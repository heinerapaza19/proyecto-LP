import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.html',
  styleUrls: ['./inicio.css']
})
export class Inicio {
  // --- Estado general ---
  mostrarChat = false;
  mensajeActual = '';
  carrito: any[] = [];

  // --- Chatbot ---
  mensajes: { texto: string; tipo: 'usuario' | 'bot' }[] = [
    { texto: '🤖 ¡Hola! Soy tu asistente de Delivery Al Toque. ¿Qué deseas pedir hoy?', tipo: 'bot' }
  ];

  // --- Categorías ---
  categorias = [
    { nombre: 'Comidas', imagen: 'https://cdn.pixabay.com/photo/2016/03/05/19/02/burger-1239241_1280.jpg' },
    { nombre: 'Bebidas', imagen: 'https://cdn.pixabay.com/photo/2016/03/05/19/02/cola-1239241_1280.jpg' },
    { nombre: 'Postres', imagen: 'https://cdn.pixabay.com/photo/2021/02/15/12/41/brownie-6017804_1280.jpg' },
    { nombre: 'Snacks', imagen: 'https://cdn.pixabay.com/photo/2017/09/04/19/22/chips-2713714_1280.jpg' }
  ];

  // --- Productos (simulados o cargados de API) ---
  productos = [
    {
      nombre: 'Hamburguesa Especial',
      precio: 12.0,
      categoria: 'Comidas',
      imagen: 'https://cdn.pixabay.com/photo/2017/12/09/08/18/burger-3000549_1280.jpg'
    },
    {
      nombre: 'Pizza Familiar',
      precio: 25.0,
      categoria: 'Comidas',
      imagen: 'https://cdn.pixabay.com/photo/2020/02/11/11/07/pizza-4835454_1280.jpg'
    },
    {
      nombre: 'Café Americano',
      precio: 6.0,
      categoria: 'Bebidas',
      imagen: 'https://cdn.pixabay.com/photo/2016/03/05/19/02/coffee-1239224_1280.jpg'
    },
    {
      nombre: 'Gaseosa 500ml',
      precio: 3.5,
      categoria: 'Bebidas',
      imagen: 'https://cdn.pixabay.com/photo/2016/11/29/06/18/coca-cola-1862017_1280.jpg'
    },
    {
      nombre: 'Brownie con Helado',
      precio: 8.5,
      categoria: 'Postres',
      imagen: 'https://cdn.pixabay.com/photo/2021/02/15/12/41/brownie-6017804_1280.jpg'
    },
    {
      nombre: 'Papas Fritas',
      precio: 5.5,
      categoria: 'Snacks',
      imagen: 'https://cdn.pixabay.com/photo/2017/09/04/19/22/chips-2713714_1280.jpg'
    }
  ];

  productosFiltrados = [...this.productos];

  // --- Funciones de categoría y carrito ---
  filtrarCategoria(cat: string) {
    this.productosFiltrados =
      cat === 'Todo' ? [...this.productos] : this.productos.filter(p => p.categoria === cat);
  }

  agregarAlCarrito(prod: any) {
    this.carrito.push(prod);
    alert(`🛒 ${prod.nombre} agregado al carrito`);
  }

  // --- Chatbot simple ---
  enviarMensaje() {
    const texto = this.mensajeActual.trim();
    if (!texto) return;

    // Mensaje del usuario
    this.mensajes.push({ texto: '🧑: ' + texto, tipo: 'usuario' });

    // Respuesta automática
    let respuesta = '🤖 Puedo ayudarte con tu pedido o mostrarte promociones.';

    if (texto.toLowerCase().includes('pedido'))
      respuesta = '🚴‍♂️ Tu pedido está en camino 🛵';
    else if (texto.toLowerCase().includes('hola'))
      respuesta = '👋 ¡Hola! Bienvenido a Delivery Al Toque.';
    else if (texto.toLowerCase().includes('menu'))
      respuesta = '🍔 Tenemos hamburguesas, pizzas, bebidas y postres disponibles.';

    this.mensajes.push({ texto: respuesta, tipo: 'bot' });
    this.mensajeActual = '';
  }
}
