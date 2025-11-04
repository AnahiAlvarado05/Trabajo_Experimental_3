debugger
let operaciones = new Problemasmatematicos (); // Crear una instancia de la clase Problemasmatematicos

// 1. Serie de Fibonacci para varios objetos

    let numerosfibonacci = [];
    let numfibonacci = parseInt(prompt("¿Cuántos números desea ingresar para la serie de Fibonacci?"));

    for (let i = 0; i < numfibonacci; i++) { // Bucle para solicitar varios números
        let num = parseInt(prompt(`Ingrese el número ${i + 1} para Fibonacci:`)); // Solicitar el número al usuario 
        numerosfibonacci.push({ "numero": num }); // Agregar el objeto con el número ingresado al arreglo
    }

    for (let i = 0; i < numerosfibonacci.length; i++) { // Bucle para procesar cada objeto en el arreglo
        operaciones.seriesfibonacci(numerosfibonacci[i].numero); // Llamar al método seriesfibonacci con el número del objeto actual
    }


// 2. Divisores de varios objetos

    let divisores = [];
    let numdiv = parseInt(prompt("¿Cuántos números desea ingresar para divisores?"));

    for (let i = 0; i < numdiv; i++) { 
        let num = parseInt(prompt(`Ingrese el número ${i + 1} para divisores:`));  
        divisores.push({ "numero": num }); 
    }

    for (let i = 0; i < divisores.length; i++) { 
        operaciones.divisores(divisores[i].numero); 
    }


// 3️. Suma de divisores de varios objetos

    let sumadivisores = [];
    let numdivisores = parseInt(prompt("¿Cuántos números desea ingresar para la suma de divisores?"));

    for (let i = 0; i < numdivisores; i++) { 
        let num = parseInt(prompt(`Ingrese el número ${i + 1} para suma de divisores:`));  
        sumadivisores.push({ "numero": num }); 
    }

    for (let i = 0; i < sumadivisores.length; i++) { 
        operaciones.sumadivisores(sumadivisores[i].numero); 
    }


// 4️. Detectar números perfectos    

    let numerosperfectos = [];
    let numperfectos = parseInt(prompt("¿Cuántos números desea ingresar para verificar números perfectos?"));

    for (let i = 0; i < numperfectos; i++) { 
        let num = parseInt(prompt(`Ingrese el número ${i + 1} para número perfecto:`));  
        numerosperfectos.push({ "numero": num }); 
    }
 
    for (let i = 0; i < numerosperfectos.length; i++) { 
        operaciones.numeroperfecto(numerosperfectos[i].numero); 
    }


// 5️. Números primos en una lista de objetos

    let numerosprimos = [];
    let numprimos = parseInt(prompt("¿Cuántos números desea ingresar para verificar números primos?"));

    for (let i = 0; i < numprimos; i++) { 
        let num = parseInt(prompt(`Ingrese el número ${i + 1} para número primo:`));  
        numerosprimos.push({ "numero": num }); 
    }

    for (let i = 0; i < numerosprimos.length; i++) { 
        operaciones.numeroprimo(numerosprimos[i].numero); 
    }


// 6. Invertir los números de varios objetos
    
    let numerosInvertidos = [];
    let numInvertidos = parseInt(prompt(`¿Cuántos números desea ingresar para invertir?`));

    for (let i=0; i < numInvertidos; i++){
        let numero = parseInt(prompt(`Ingrese el numero ${i+1} para invertir`));
        numerosInvertidos.push({numero});
    }

    for (let i=0; i < numerosInvertidos.length; i++){
        operaciones.invertirNumero(numerosInvertidos[i].numero);
    }


    // 7. Contar dígitos de varios objetos

    let contarDigitos = [];
    let contDigitos = parseInt(prompt(`¿Cuántos números desea ingresar para contar dígitos?`));

    for (let i=0; i < contDigitos; i++){
        let numero = parseInt(prompt(`Ingrese el numero ${i+1} para contar digitos`));
        contarDigitos.push({numero});
    }

    for (let i=0; i < contarDigitos.length; i++){
        operaciones.contarDigitos(contarDigitos[i].numero);
    }


// 8. Factorial de varios objetos
    let factoriales = [];
    let numFactoriales = parseInt(prompt(`¿Cuántos números desea ingresar para calcular su factorial?`));

    for (let i=0; i < numFactoriales; i++){
        let numero = parseInt(prompt(`Ingrese el numero ${i+1} para calcular su factorial`))
    }

    for (let i=0; i < factoriales.length; i++){
        operaciones.factorialNumero(factoriales[i].numero);
    
    }


// 9. Sumas sucesivas en varios objetos
    let sumasSucesivas = [];
    let numSumas = parseInt(prompt(`¿Cuántos números desea ingresar para realizar sumas sucesivas?`));

    for (let i=0; i < numSumas; i++){
        let numero = parseInt(prompt(`Ingrese el numero ${i+1} para realizar sumas sucesivas`));
        let veces = parseInt(prompt("¿Cuántas veces desea sumarlo?")); 
        sumasSucesivas.push({ "numero": numero, "veces": veces });
    }

    for (let i=0; i < sumasSucesivas.length; i++){
        operaciones.sumasSucesivas(sumasSucesivas[i].numero, sumasSucesivas[i].veces);
    }


// 10. Restas sucesivas en varios objetos
    let restaSucesivas = [];
    let numRestas = parseInt(prompt(`¿Cuántos números desea ingresar para realizar restas sucesivas?`));

    for (let i=0; i < numRestas; i++){
        let numero = parseInt(prompt(`Ingrese el numero ${i+1} para realizar restas sucesivas`));
        let numero2 = parseInt(prompt("Ingrese el numero a restar"));  
        restaSucesivas.push({ "numero": numero, "numero2": numero2 });
    }

    for (let i=0; i < restaSucesivas.length; i ++){
        operaciones.restasSucesivas(restaSucesivas[i].numero, restaSucesivas[i].numero2);
    }


    