const { PhoneNumberUtil, PhoneNumberFormat } = require('google-libphonenumber');

const phoneUtil = PhoneNumberUtil.getInstance()


const ValidatePhoneNumber = (phoneNumber, countryCode) => {

    try {
        const number = phoneUtil.parseAndKeepRawInput(phoneNumber, countryCode)

        const isValid = phoneUtil.isValidNumber(number)
        const formattedNumber = phoneUtil.format(number, PhoneNumberFormat.E164)

        return {
            isValid, formattedNumber
        }
    } catch (error) {
        return { isValid: false, error: "Invalid phone number" }
    }
}


module.exports = ValidatePhoneNumber