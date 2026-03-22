const passport = require('passport')
var GoogleStrategy = require('passport-google-oauth20').Strategy;
const UserAuthRepository = require('../repositories/userAuthRepository')
const userDetailsRepository = require('../repositories/userDetailsRepository')
const UserAuthService = require('../services/authenticationService')




passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACK_URL
},
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await UserAuthRepository.findByGoogleId({ googleId: profile.id })
      let user_details
      if (!user) {
        user = await UserAuthRepository.findByEmail({ email: profile.emails[0].value })
        user_details = await userDetailsRepository.findByEmail({ email: profile.emails[0].value })
        if (user) {
          // console.log(profile.photos[0].value)
          // user.googleId = profile.id
          // await user.save()

          await UserAuthRepository.updateGoogleId({email:user.email, googleId:profile.id})
        }
        if (user_details) {
          // user_details.userImage = profile.photos?.[0]?.value || "";
          // await user_details.save()

          await userDetailsRepository.updateGoogleProfileImage({email:user_details.email, userImage:profile.photos?.[0]?.value || ""})
          console.log("finally here")
        }
      }
      if (!user) {
        return done(null, false, { message: "User not authorized for Google login" })
      }

      return done(null, user)

    } catch (error) {
      return done(error, false)
    }
  }
));
