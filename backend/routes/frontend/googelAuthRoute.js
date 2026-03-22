const express = require('express');
const router = express.Router();
const passport = require('passport');
const googleCallbackHandler  = require("../../controllers/authentication/googleAuth")

router.get('/google', passport.authenticate('google', {
  scope: ['profile', 'email']
}));

router.get('/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: `${process.env.VITE_FRONTEND_URL}/notauthorized` }),
  googleCallbackHandler
);

module.exports = router;
