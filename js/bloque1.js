class Problemasmatematicos {
    
    // 1. Serie de Fibonacci de un objeto númerico

    seriesfibonacci() {
        let numero = parseInt(prompt('Ingrese el número de términos para la serie Fibonacci:'));
        let anterior = 0;
        let actual = 1;
        
        console.log(`--------------- Serie de Fibonacci ---------------`)
        console.log(`Número: ${numero}`)
        console.log(anterior);
        console.log(actual);

        for (let i = 2; i < numero; i++) {
            let nuevo = anterior + actual;
            console.log(nuevo);
            anterior = actual;
            actual = nuevo;
        }

        return {numero};
    }

    // 2. Divisores de un número (objeto)

    divisores() {
        let numero = parseInt(prompt('Ingrese un número para calcular sus divisores:'));

        console.log(`--------------- Divisores de un número ---------------`)
        console.log(`Divisores de ${numero}:`);
        for (let i = 1; i <= numero; i++) {
            if (numero % i === 0) {
                console.log(i);
            }
        }

        return {numero};
    }

    //3. Suma de los divisores de un número

    sumadivisores(){
        let numero = parseInt(prompt('Ingrese un número para sumar sus divisores:'));
        let suma = 0;
        let serie = '';
        
        console.log(`--------------- Suma de los divisores ---------------`);
        for (let i = 1; i <= numero; i++) {
            if (numero % i === 0) {
                suma += i;
                serie += i + (i === numero ? ' = ' : ' + ');
            }
        }

        console.log(`Número: ${numero}`);
        console.log(serie + suma);
        return {numero};
    }

    // 4. Verificar si el número de un objeto es perfecto

    numeroperfecto(){
        let numero = parseInt(prompt('Ingrese un número para verificar si es perfecto:'));
        let sumaDivisores = 0;
        
        for (let i = 1; i < numero; i++) {
            if (numero % i === 0) {
                sumaDivisores += i;
            }
        }
        
        console.log(`--------------- Número perfecto ---------------`);
        if (sumaDivisores === numero) {
            console.log(numero + " es un número perfecto");
        } else {
            console.log(numero + " no es perfecto");
        }

        return {numero};
    }

    // 5. Verificar si el número es primo

    numeroprimo(){
        let numero = parseInt(prompt('Ingrese un número para verificar si es primo:'));
        let contador = 0;

        for (let i = 2; i < numero; i++) {
            if (numero % i === 0) {
                contador++;
            }
        }

        console.log(`--------------- Número primo ---------------`)
        if (contador === 0 && numero > 1) {
            console.log(numero + " es un número primo");
        } else {
            console.log(numero + " no es un número primo");
        }

        return {numero};
    }
    
    // 6. Invertir los dígitos de un número
    invertirNumero(){
        let numero = parseInt(prompt(`Ingrese un numero para invertir`));
        let invertido = 0;

        while(numero > 0) {
            let digito = numero % 10;
            invertido = invertido * 10 + digito;
            numero = Math.floor(numero / 10);
        }
        console.log(`El numero invertido es: `+ invertido);
        return {invertido};
    }

    // 7. Contar dígitos de un número
    contarDigitos(){
        let numero = parseInt(prompt(`Ingrese un numero para contar sus digitos`));
        let contador = 0;
        while(numero > 0) {
            numero = Math.floor(numero / 10);
            contador ++;
        }
        console.log(`El numero tiene: ` + contador + ` digitos`);
        return {digitos: contador};
    }
    
    // 8. Factorial de un número
    factorialNumero(){
        let numero = parseInt(prompt(`Ingrese un numero para calcular su factorial`));
        let factorial = 1;

        for (let i=1; i <= numero; i++){
            factorial = factorial * i;
        }
        console.log(`El factorial de ` + numero + ` es ` + factorial);
        return {numero, factorial};
    }
    
    // 9. Sumas sucesivas
    sumasSucesivas(){
        let numero = parseInt(prompt(`Ingrese un numero para realizar sumas sucesivas`));
        let veces = parseInt(prompt(`Ingrese cuantas veces sumar`));
        let suma = 0;

        for (let i=0; i < numero; i++){
            suma+= veces;
        }
        console.log(`El resultado de las sumas sucesivas es: ` + suma);
        return {numero, veces, suma};
    }

    // 10. Restas sucesivas
    restasSucesivas(){
        let numero = parseInt(prompt(`Ingrese un numero para realizar restas sucesivas`));
        let numero2 = parseInt(prompt(`Ingrese el numero a restar`));

        while (numero > 0){
            numero -= numero2;
        }
        console.log(`El numero de restas sucesivas es: ` + numero);
        return {resultado: numero};
    }
}

let ejercicios = new Problemasmatematicos();
ejercicios.seriesfibonacci();
ejercicios.divisores();
ejercicios.sumadivisores();
ejercicios.numeroperfecto();
ejercicios.numeroprimo();
ejercicios.invertirNumero();
ejercicios.contarDigitos();
ejercicios.factorialNumero();
ejercicios.sumasSucesivas();
ejercicios.restasSucesivas();
