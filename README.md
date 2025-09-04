# Hola 👋

Por cuestiones de tiempo no pude responder a todas las preguntas de Angular, y los ejercicios de Java no los realicé completamente debido a que no poseo conocimiento práctico en ellos. Sin embargo, investigué sobre Java para poder responder las primeras preguntas y estoy totalmente dispuesto a aprender cualquier lenguaje o tecnología que sea necesario para mejorar mis habilidades.

A continuación, adjunto mis respuestas a las preguntas realizadas:

---

## 📋 Conceptos Fundamentales de Java

### Diferencia entre tipos primitivos (`int`) y objetos (`Integer`) en Java

#### `int = 5` (Tipo Primitivo)
- Es un **tipo de valor primitivo**, cuyo valor se guarda directamente en el **stack**.
- El stack es un espacio en la **memoria RAM** que guarda los tipos primitivos como `int`, `double`, `boolean`, etc.
- Su funcionalidad principal es ser utilizado temporalmente, liberando espacio cuando ya no se requiere.
- Al llamar un método con variables locales o argumentos de tipo `int`, se crea un espacio en el stack. Al finalizar el método, se libera automáticamente el espacio ocupado.

#### `Integer x = 5` (Clase / Objeto)
- Se guarda **en el stack y en el heap**:
  - En el **stack**: la referencia al objeto.
  - En el **heap**: el objeto que contiene el valor `5`.
- Al ser un objeto, permite usar métodos como `Integer.parseInt()`, `toString()`, entre otros.
- La memoria se libera cuando **no existen referencias** que apunten al objeto en el heap.

---

### ¿Qué hace el Garbage Collector?

El **Garbage Collector** es un mecanismo de Java que:
- Libera automáticamente la memoria de los objetos que ya no tienen referencias activas.
- Evita **fugas de memoria** y ayuda a mantener la eficiencia del programa.
- Funciona principalmente sobre el **heap**, eliminando objetos no utilizados para liberar espacio.
- Busca en el heap qué referencias hay y cuáles se están usando, eliminando las que no se usan para liberar espacio.

---

### ¿Qué diferencia hay entre `==` y `equals()`?

#### Operador `==`
```java
String a = new String("Yosip");
String b = new String("Yosip");
System.out.println(a == b); // false
```
- Compara **referencias de memoria**
- El resultado es falso porque apuntan a diferentes objetos

#### Método `equals()`
```java
String a = new String("Hola");
String b = new String("Hola");
System.out.println(a.equals(b)); // true
```
- Por defecto compara referencias, pero en clases como `String` compara **contenido/valor**
- El resultado es true porque comparan el contenido

---

### Diferencia entre ArrayList y HashMap

#### ArrayList
```java
ArrayList<String> lista = new ArrayList<>();
lista.add("Neru");
lista.add("Luna");
System.out.println(lista.get(0)); // "Neru"
```
- Es un **arreglo dinámico** que crece automáticamente
- Permite duplicados y mantiene el orden de inserción
- Se accede por índice usando `get(index)`

#### HashMap
```java
HashMap<Integer, String> mapa = new HashMap<>();
mapa.put(1, "Juan");
mapa.put(2, "Ana");
System.out.println(mapa.get(2)); // "Ana"
```
- Es un **mapa** que contiene clave-valor
- Las claves no se pueden repetir, pero los valores sí
- Se accede por clave usando `get(key)`

---

### ¿Qué es el polimorfismo?

El **polimorfismo** es la capacidad de un objeto de comportarse de diferentes maneras según el contexto, aunque comparta la misma interfaz o método.

```java
class Calculadora {
    int sumar(int a, int b) {
        return a + b;
    }
    
    double sumar(double a, double b) {
        return a + b;
    }
}

Calculadora calc = new Calculadora();
System.out.println(calc.sumar(2, 3)); // usa int
System.out.println(calc.sumar(2.5, 3.1)); // usa double
```

**Polimorfismo = un mismo método, múltiples comportamientos**

---

## 🗄️ Bases de Datos

### ¿Qué es una base de datos relacional?

Es un sistema de almacenamiento de datos que:
- Almacena los datos en **tablas**
- Las tablas están formadas por **columnas y filas**
- Pueden tener **relaciones entre sí** para una mayor organización

### Diferencia entre clave primaria y clave foránea

- **Clave primaria**: Es un identificador único de una fila (como un ID)
- **Clave foránea**: Es un campo en una tabla que hace referencia a una llave primaria de otra tabla, creando relaciones entre tablas

### ¿Qué significa SQL y para qué se utiliza?

**SQL** (Structured Query Language) es un lenguaje de programación para trabajar con bases de datos relacionales, que permite la gestión de tablas como crear, eliminar, editar, etc. Toda acción a una base de datos se hace por SQL, incluso los ORM la utilizan en sus métodos.

### Comandos básicos de SQL

- **SELECT**: Selecciona tablas
- **INSERT**: Inserta datos en una tabla
- **DROP**: Elimina tablas o base de datos
- **CREATE**: Crea base de datos o tablas

### ¿Qué son los índices y cómo mejoran el rendimiento?

Los **índices** son una forma de consultar la base de datos yendo directamente al punto de búsqueda sin tener que recorrer toda la tabla.

```sql
CREATE INDEX "nombre_indice" ON users(name)
```

Características:
- Se deben crear manualmente (no vienen por defecto)
- Usan espacio adicional al crear el índice
- Mejoran las consultas haciéndolas más rápidas

### Tipos de JOIN

- **INNER JOIN**: Devuelve solo los registros que tienen coincidencia en ambas tablas
- **LEFT JOIN**: Trae todos los datos de la primera tabla (izquierda) sin importar si hay coincidencia
- **RIGHT JOIN**: Trae todos los datos de la segunda tabla (derecha) sin importar si hay coincidencia  
- **FULL JOIN**: Trae todos los registros de ambas tablas sin importar si hay coincidencia

### ¿Cuándo usar subconsulta vs JOIN?

- **Subconsultas**: Cuando necesito datos específicos de una columna (ej: si un usuario compró un producto específico)
- **JOIN**: Cuando necesito visualizar todos los datos de la tabla que estoy uniendo, no solo un dato específico

---

## 🏗️ Arquitectura y Patrones de Diseño

### Principios SOLID

1. **S** - Una clase debe tener solo 1 función
2. **O** - No se pueden modificar las clases existentes, sino heredar de ellas
3. **L** - Las clases que heredan deben poder reemplazar a la superclase sin romper nada
4. **I** - Las clases no deben tener métodos que no utilicen
5. **D** - Depender de abstracciones, no de concreciones

### ¿Por qué usar DTOs en lugar de exponer directamente entidades JPA?

Los **DTOs** (Data Transfer Objects) permiten:
- **Validar** qué datos entran o salen
- Especificar en los endpoints qué datos deben entrar y de qué tipo
- Tener más **control del traslado de datos**
- **Seguridad** al no exponer la estructura interna de las entidades

### Inyección de Dependencias

Es una forma de poder utilizar diferentes "cascarones" de repositorios (clases) que da acceso a diferentes métodos. Consiste en inyectar esa clase a una instancia de otra clase que necesita ese repositorio.

### Patrón MVC

Es un **patrón de arquitectura** para el desarrollo de software que se divide en:

- **Modelo**: Lógica de negocio y gestión de datos
- **Vista**: Interfaz del usuario (lo que ve)
- **Controlador**: Puente entre la vista y el modelo

### Diferencia entre clase abstracta e interfaz

- **Clase abstracta**: No se puede instanciar, se usa para extender en otras clases, especifica métodos y propiedades que debe cumplir la subclase
- **Interfaz**: Similar pero no te dice cómo debes utilizar tus métodos, tampoco se puede instanciar

### Cohesión en diseño de software

Es que una clase, componente o módulo **haga solo una cosa**. En React, por ejemplo, se aconseja que el componente no tenga varias funciones sino solo una, de esta manera el código es más ordenado, limpio y fácil de leer.

### Separación de responsabilidades

Es que los componentes no tengan diferentes roles sino **solo 1**. Esto se conoce como principios de software.

### Patrón Singleton

**Cuándo usarlo**: Para crear solo una instancia de la clase, sirve para un acceso global en todo el sistema.

**Desventajas**: 
- Es difícil de testear ya que se depende de ella
- Puede crear acoplamiento fuerte en el sistema

### Patrón Strategy

Es una forma en que las clases implementan una **interfaz** para implementar sus métodos, y estas clases se usan para tener diferentes clases con diferentes métodos donde cada una implementa su método como quiere.

### Patrón Repository

**Cuándo aplicarlo**: Cuando quiero mantener la **lógica de negocio igual** y tener **múltiples fuentes de datos**.

---

## 🌐 APIs y Microservicios

### ¿Qué es una API RESTful?

Es una **interfaz de comunicación** entre diferentes sistemas, cuya función es intercambiar datos y gestionarlos. Se basa en el principio REST:

- El **cliente y servidor** deben estar separados
- Cada solicitud debe tener **toda la información** para procesarla
- Los datos se pueden guardar en el **cache del cliente** para mejorar el rendimiento
- Los endpoints a los recursos deben ser **coherentes**

### Microservicios

Es una forma de trabajar donde un software se **divide en pequeños servicios**, módulos o componentes.

**Ventajas**:
- Fácil de escalar
- Están independientes
- Se puede desarrollar en diferente tecnología
- Si falla uno es fácil de corregir

**Desventajas**:
- Puede haber datos duplicados
- La comunicación es por medio de APIs
- Es más difícil gestionar cada servicio para su despliegue o monitoreo

### Autenticación y Autorización en API REST

Implementaría **JWT** para generar tokens para cada usuario. En ese token iría el rol, el cual cuando ese usuario haga una petición al recurso yo verifico si ese rol tiene permisos o no.

---

## 🏛️ Arquitecturas de Software

### Arquitectura en Capas vs Hexagonal

**Arquitectura en Capas**: Está separada por directorios donde cada uno cumple una responsabilidad sin mezclarse una con otras.

**Arquitectura Hexagonal**: *No la conozco jeje*



*Este documento representa mi conocimiento actual y mi disposición para seguir aprendiendo y mejorando en el campo del desarrollo de software.*