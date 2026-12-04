def suma_numeros(n=4): 
    if n == 1: 
        return 1; 
    else: 
        return n + suma_numeros(n - 1); 
print("resultado", suma_numeros)