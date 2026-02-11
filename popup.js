const resultField = document.getElementById("result");
const statusField = document.getElementById("status");

const firstNames = ["Ana", "Lucas", "Marina", "João", "Carla", "Rafael", "Fernanda", "Bruno", "Juliana", "Thiago"];
const lastNames = ["Silva", "Souza", "Lima", "Oliveira", "Santos", "Almeida", "Pereira", "Costa", "Ribeiro", "Carvalho"];
const streets = ["Rua das Flores", "Avenida Brasil", "Rua São José", "Rua do Comércio", "Avenida Paulista", "Rua das Palmeiras"];
const cities = ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Curitiba", "Recife", "Porto Alegre"];
const states = ["SP", "RJ", "MG", "PR", "PE", "RS"];
const banks = ["Itaú", "Banco do Brasil", "Caixa", "Bradesco", "Santander", "Nubank", "Inter"];
const ufCodes = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28"];
const plateLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const passwordChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";

const randomInt = (max) => Math.floor(Math.random() * max);
const randomDigits = (length) => Array.from({ length }, () => randomInt(10)).join("");
const randomFrom = (list) => list[randomInt(list.length)];
const formatCpf = (digits) => digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
const formatCnpj = (digits) => digits.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");

function calcDigit(numbers, factors) {
  const total = numbers.reduce((sum, num, index) => sum + num * factors[index], 0);
  const rest = total % 11;
  return rest < 2 ? 0 : 11 - rest;
}

function generateCpf() {
  const base = Array.from({ length: 9 }, () => randomInt(10));
  const d1 = calcDigit(base, [10, 9, 8, 7, 6, 5, 4, 3, 2]);
  const d2 = calcDigit([...base, d1], [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);
  return formatCpf([...base, d1, d2].join(""));
}

function generateCnpj() {
  const base = Array.from({ length: 8 }, () => randomInt(10));
  const branch = [0, 0, 0, 1];
  const numbers = [...base, ...branch];
  const d1 = calcDigit(numbers, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const d2 = calcDigit([...numbers, d1], [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  return formatCnpj([...numbers, d1, d2].join(""));
}

function generateCnh() {
  const digits = Array.from({ length: 9 }, () => randomInt(10));
  let sum1 = 0;

  for (let i = 0; i < 9; i += 1) {
    sum1 += digits[i] * (9 - i);
  }

  let d1 = 11 - (sum1 % 11);
  let inc = 0;
  if (d1 >= 10) {
    d1 = 0;
    inc = 2;
  }

  let sum2 = 0;
  for (let i = 0; i < 9; i += 1) {
    sum2 += digits[i] * (i + 1);
  }

  let d2 = 11 - ((sum2 + inc) % 11);
  if (d2 >= 10) d2 = 0;

  return `${digits.join("")}${d1}${d2}`;
}

function generateRg() {
  const base = randomDigits(8);
  const nums = base.split("").map(Number);
  const sum = nums.reduce((acc, num, index) => acc + num * (2 + index), 0);
  const mod = 11 - (sum % 11);
  const dv = mod === 10 ? "X" : mod === 11 ? "0" : String(mod);
  return `${base}${dv}`.replace(/(\d{2})(\d{3})(\d{3})([\dX])/, "$1.$2.$3-$4");
}

function generateTituloEleitor() {
  const seq = randomDigits(8);
  const uf = randomFrom(ufCodes);
  const seqNums = seq.split("").map(Number);

  const sum1 = seqNums.reduce((acc, num, index) => acc + num * (index + 2), 0);
  let d1 = sum1 % 11;
  if (d1 === 10) d1 = 0;

  const ufNums = uf.split("").map(Number);
  const sum2 = ufNums[0] * 7 + ufNums[1] * 8 + d1 * 9;
  let d2 = sum2 % 11;
  if (d2 === 10) d2 = 0;

  return `${seq}${uf}${d1}${d2}`;
}

function generateCep() {
  return `${randomDigits(5)}-${randomDigits(3)}`;
}

function randomPlateLetter() {
  return plateLetters[randomInt(plateLetters.length)];
}

function generatePlaca() {
  return `${randomPlateLetter()}${randomPlateLetter()}${randomPlateLetter()}${randomInt(10)}${randomPlateLetter()}${randomInt(10)}${randomInt(10)}`;
}

function luhnDigit(numberWithoutCheck) {
  const digits = numberWithoutCheck.split("").map(Number).reverse();
  const sum = digits.reduce((acc, digit, index) => {
    if (index % 2 === 0) {
      const doubled = digit * 2;
      return acc + (doubled > 9 ? doubled - 9 : doubled);
    }
    return acc + digit;
  }, 0);

  return (10 - (sum % 10)) % 10;
}

function generateCreditCard() {
  const prefix = randomFrom(["4", "51", "52", "53", "54", "55"]);
  const size = 15;
  let body = prefix;

  while (body.length < size) {
    body += randomInt(10);
  }

  const check = luhnDigit(body);
  const card = `${body}${check}`;
  return card.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, "$1 $2 $3 $4");
}

function generatePassword(length = 12) {
  const chars = Array.from({ length }, () => passwordChars[randomInt(passwordChars.length)]).join("");
  return chars;
}

function generateBankAccount() {
  const bank = randomFrom(banks);
  const agency = randomDigits(4);
  const accountBase = randomDigits(8);
  const nums = accountBase.split("").map(Number);
  const weights = [9, 8, 7, 6, 5, 4, 3, 2];
  const sum = nums.reduce((acc, num, idx) => acc + num * weights[idx], 0);
  let dv = 11 - (sum % 11);
  if (dv >= 10) dv = 0;

  return {
    banco: bank,
    agencia: agency,
    conta: `${accountBase}-${dv}`,
    tipo: randomFrom(["corrente", "poupança"])
  };
}

function generatePerson() {
  const firstName = randomFrom(firstNames);
  const lastName = randomFrom(lastNames);
  const fullName = `${firstName} ${lastName}`;
  const city = randomFrom(cities);
  const state = randomFrom(states);
  const street = randomFrom(streets);
  const number = randomInt(900) + 100;
  const cep = generateCep();
  const phone = `(${randomInt(90) + 10}) 9${randomDigits(4)}-${randomDigits(4)}`;
  const email = `${firstName}.${lastName}${randomInt(100)}@teste.dev`.toLowerCase();

  return {
    nome: fullName,
    email,
    telefone: phone,
    cpf: generateCpf(),
    cnpj: generateCnpj(),
    cnh: generateCnh(),
    rg: generateRg(),
    tituloEleitor: generateTituloEleitor(),
    cartaoCredito: generateCreditCard(),
    senha: generatePassword(14),
    contaBancaria: generateBankAccount(),
    placaVeiculo: generatePlaca(),
    endereco: `${street}, ${number}`,
    cidade: city,
    estado: state,
    cep
  };
}

function render(action) {
  let output = "";

  if (action === "cpf") output = generateCpf();
  if (action === "cnpj") output = generateCnpj();
  if (action === "cnh") output = generateCnh();
  if (action === "rg") output = generateRg();
  if (action === "titulo") output = generateTituloEleitor();
  if (action === "cep") output = generateCep();
  if (action === "placa") output = generatePlaca();
  if (action === "cartao") output = generateCreditCard();
  if (action === "conta") output = JSON.stringify(generateBankAccount(), null, 2);
  if (action === "senha") output = generatePassword();
  if (action === "person") output = JSON.stringify(generatePerson(), null, 2);

  resultField.value = output;
  statusField.textContent = "Pronto para copiar.";
}

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => render(button.dataset.action));
});

document.getElementById("copy").addEventListener("click", async () => {
  if (!resultField.value.trim()) {
    statusField.textContent = "Gere algum dado antes.";
    return;
  }

  try {
    await navigator.clipboard.writeText(resultField.value);
    statusField.textContent = "Copiado para a área de transferência.";
  } catch {
    statusField.textContent = "Não foi possível copiar automaticamente.";
  }
});
