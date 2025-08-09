const cookieConfig = {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  maxAge: 10 * 60 * 1000,
};

const clearCookies = (res) => {
    res.clearCookie("oauth_mode");
    res.clearCookie("oauth_state");
    res.clearCookie("oauth_code_verifier");
}

export { cookieConfig, clearCookies };