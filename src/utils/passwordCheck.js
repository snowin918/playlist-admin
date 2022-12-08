export function isStrongPassword(password) {
  var validation = {
    isNumber: function (val) {
      var pattern = /^\d+$/;
      return pattern.test(val);
    },
    isLowercase: function (val) {
      var pattern = /[a-z]/;
      return pattern.test(val);
    },
    isUppercase: function (val) {
      var pattern = /[A-Z]/;
      return pattern.test(val);
    },
    isSpecialChar: function (val) {
      var pattern = /^[!@#\$%\^\&*\)\(+=._-]+$/g;
      return pattern.test(val);
    },
  };

  var passwordArray = password.split('');

  var rating = {
    number: 0,
    lowercase: 0,
    uppercase: 0,
    specialChar: 0,
    total: 0,
  };

  for (var i = 0; i < passwordArray.length; i++) {
    if (validation.isNumber(passwordArray[i])) {
      rating.number = 1;
    } else if (validation.isLowercase(passwordArray[i])) {
      rating.lowercase = 1;
    } else if (validation.isUppercase(passwordArray[i])) {
      rating.uppercase = 1;
    } else if (validation.isSpecialChar(passwordArray[i])) {
      rating.specialChar = 1;
    }
  }

  rating.total =
    rating.number + rating.lowercase + rating.uppercase + rating.specialChar;

  if (rating.total >= 3) {
    return true;
  } else {
    return false;
  }
}
