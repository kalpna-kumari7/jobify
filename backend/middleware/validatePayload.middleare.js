const validator = require("validator");

/***
 * ! how rules define in routes
 * const rules = {
 *  name: { required: true, type: "string", minLength: 3 },
 *  email: { required: true, type: "email" }, 
 * password: { required: true, type: "password", minLength: 8 } 
 * };
 * 
 * !middleware use in route
 * ! Get validated + sanitized data 
 * ! const { name, email, password } = req.validatedPayloadData; ==> in controller -> db 
  */

const validatePayload = (rules) => {
  return (req, res, next) => {
    let validatedPayloadData = {};
    let payloadError = {};

    for (let field in rules) {
      let value = req.body[field] ? String(req.body[field]) : "";

      //? Sanitize data

      value = validator.trim(value);
      value = validator.escape(value);

      //? destructuring -> Extract field rules

      const { type, required, maxLength, minLength } = rules[field];

      //? check empty fields

      if (required && validator.isEmpty(value)) {
        payloadError[field] = `${field} is required`;
        continue;
      }

      //validate type based

      switch (type) {
        //! type = "string" for input type text
        case "string":
          if (!validator.isAlpha(value)) {
            payloadError[field] = `${field}  must contain only alphabets`;
          }
          break;

        case "email":
          if (!validator.isEmail(value)) {
            payloadError[field] = `must be a valid email address`;
          }
          break;

        case "password":
          if (!validator.isStrongPassword(value, { minLength: 8 })) {
            payloadError[field] = `${field} must be a strong password`;
          }
          break;

        case "number":
          if (!validator.isNumeric(value)) {
            payloadError[field] = `${field} must contain only numbers`;
          }
          break;

        case "alphanumeric":
          if (!validator.isAlphanumeric(value)) {
            payloadError[field] = `${field} must be alphanumeric (e.g. john123)`;
          }
          break;

        default:
          break;
      }

      // check length

      if (minLength && validator.isLength(value, { min: minLength })) {
        payloadError[field] = `${field} must be at least ${minLength} characters long`;
      }

      if (maxLength && validator.isLength(value, { max: maxLength })) {
        payloadError[field] = `${field}  must not exceed ${maxLength} characters`;
      }

      // save validated data to validatedPayloadData
      validatedPayloadData[field] = value;

    } //loop end

    // if error
    if (Object.keys(payloadError).length > 0) {
        return res.status(400).json({
        success: false,
        message: "Validation failed. Please check the input fields.",
        errors: payloadError,
      });
    }

    //if no error / success -> pass clean data

    req.validatedPayloadData = validatePayload;

    next();
  };
};

module.exports = validatePayload;
