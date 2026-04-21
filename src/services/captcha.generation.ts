import svgCaptcha from "svg-captcha"

const generateNewCaptcha = () => {
  return svgCaptcha.create({
    size: 5,
    ignoreChars: "oOi1",
    noise: 6,
    color: true,
    background: "#fcad03",
  });
};

export{ generateNewCaptcha }