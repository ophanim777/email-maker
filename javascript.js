function maskEmail(email) {
  const atIndex = email.indexOf('@');
  const beginPart = email.slice(0, atIndex);
  const domainPart = email.slice(atIndex);


  const firstChar = beginPart[0];
  const lastChar = beginPart[beginPart.length - 1];
  const masked = '*'.repeat(beginPart.length - 2);

  return firstChar + masked + lastChar + domainPart;
}

let email = "apple.pie@example.com";
console.log(maskEmail(email));