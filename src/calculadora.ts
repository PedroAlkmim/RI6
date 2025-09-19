import * as readline from "readline";

abstract class Operacao {
  abstract calcular(a: number, b: number): number;
}

class Soma extends Operacao {
  calcular(a: number, b: number): number {
    return a + b;
  }
}

class Subtracao extends Operacao {
  calcular(a: number, b: number): number {
    return a - b;
  }
}

class Divisao extends Operacao {
  calcular(a: number, b: number): number {
    if (b === 0) throw new Error("Divisão por zero não permitida!");
    return a / b;
  }
}

class Potencia extends Operacao {
  calcular(a: number, b: number): number {
    return Math.pow(a, b);
  }
}

class Radiciacao extends Operacao {
  calcular(a: number, b: number): number {
    if (b === 0) throw new Error("Índice da raiz não pode ser zero!");
    return Math.pow(a, 1 / b);
  }
}

class Bhaskara {
  calcular(a: number, b: number, c: number): string {
    const delta = b * b - 4 * a * c;
    if (delta < 0) return "Não existem raízes reais.";
    if (delta === 0) {
      const x = -b / (2 * a);
      return `Raiz única: x = ${x}`;
    }
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    return `Duas raízes reais: x1 = ${x1}, x2 = ${x2}`;
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function menu() {
  console.log("\nCalculadora");
  console.log("1 - Soma");
  console.log("2 - Subtração");
  console.log("3 - Divisão");
  console.log("4 - Potência");
  console.log("5 - Radiciação");
  console.log("6 - Bhaskara");
  console.log("0 - Sair");
}

function main() {
  menu();
  rl.question("Escolha uma opção: ", (opcao: string) => {
    if (opcao === "0") {
      console.log("Encerrando");
      rl.close();
      return;
    }

    if (opcao === "6") {
      rl.question("Informe os coeficientes a, b, c (separados por espaço): ", (input: string) => {
        const [a, b, c] = input.split(" ").map(Number);
        const bhaskara = new Bhaskara();
        console.log(bhaskara.calcular(a, b, c));
        main();
      });
      return;
    }

    rl.question("Informe dois números (separados por espaço): ", (input: string) => {
      const [a, b] = input.split(" ").map(Number);
      let operacao: Operacao;

      switch (opcao) {
        case "1": operacao = new Soma(); break;
        case "2": operacao = new Subtracao(); break;
        case "3": operacao = new Divisao(); break;
        case "4": operacao = new Potencia(); break;
        case "5": operacao = new Radiciacao(); break;
        default:
          console.log("Opção inválida!");
          main();
          return;
      }

      try {
        console.log("Resultado:", operacao.calcular(a, b));
      } catch (err) {
        if (err instanceof Error) console.log("Erro:", err.message);
        else console.log("Erro desconhecido:", err);
      }

      main();
    });
  });
}

main();
