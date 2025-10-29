CREATE TABLE usuarios (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE,
      contraseña TEXT,
      tipo TEXT,
      nombre TEXT,
      telefono TEXT,
      provincia TEXT,
      municipio TEXT,
      direccion TEXT,
      nombreNegocio TEXT,
      tiponegocio TEXT,
      descripcion TEXT,
      plan TEXT
    );
INSERT INTO usuarios VALUES(1,'corine@email.com','$2b$10$x/EIN.Cq4H0yUQEfplBBweKjXwGHKAaG/uTyqbzeiJnMmlGnIifQe','negocio','Corine Machado Alcolea','56174520','Santiago de Cuba','Santiago de Cuba','Avenida Céspedes entre E y I no.263','Corine Boutique','Ropa y accesorios','Hazte chulo con nosotros ! Ropas para todas las edades y estilos!','trial');
INSERT INTO usuarios VALUES(2,'michel@email.com','$2b$10$4KQz1P//yvyRBdoSKu.joOhjw2wrsQEINXaLgbw/j6x7AZkhLVrVS','negocio','Raya Michel Luis','56773232','Santiago de Cuba','Segundo Frente','San Juan no. 44 entre Alberto y Giron','El bailarin','Educación &#x2F; Clases particulares','Aprende a bailar!','premium');
INSERT INTO usuarios VALUES(3,'michelmejor98@gmail.com','$2b$10$sxuIYit7SgJbx5//e.UubuQhdROJ68tW5LBaYufCVVtjaTIfQwN.a','negocio','Rovaldy Michel','58962908','Santiago de Cuba','Santiago de Cuba','Facultad #1 de medicina','MerCado','Educación &#x2F; Clases particulares','Encuentra productos, servicios y negocios cerca de ti.','premium');
INSERT INTO usuarios VALUES(4,'elon@gmail.com','$2b$10$nIww1oSAP7vgbmifaobt7e.VRrVy0ngVALEZdUUF35FLoEPq3WyYK','negocio','Elon Musk','58962908','Santiago de Cuba','Santiago de Cuba','Espacio','Starlink','Otro','Conéctate por mas alejado que estés!','premium');
INSERT INTO usuarios VALUES(5,'xavier@gmail.com','$2b$10$ZJLQPcUOPH2SQziEZt9OIu8bjduu/JzNvVs0hjVJfK4nhiFww/NWm','usuario','Xavier Masherano','58962908','Santiago de Cuba','Palma Soriano','Calle Cuba no. 208','Starlink','Otro','Conéctate por mas alejado que estés!','gratis');
INSERT INTO usuarios VALUES(6,'mac@email.com','$2b$10$Lkk8HpiOXsnlH7phMjpL1uvac5RqATBLKTbqquqMFpsOZmlAK9M9m','usuario','McGregor','50989898','Santiago de Cuba','Santiago de Cuba','calle c','','','','gratis');
INSERT INTO usuarios VALUES(7,'rovaldy@email.com','$2b$10$7nWxrabUhUAm7v2.IDSb0ecC5ZPzO6Mnu5E2y2gbyhGTa4J1TA1i6','negocio','Rovaldy Michel','58962908','Santiago de Cuba','Santiago de Cuba','Pastorita e&#x2F; 4ta y sexta','SpaceX','Otro','Exploramos el inexplorable!!','premium');
CREATE TABLE publicaciones (
      id SERIAL PRIMARY KEY,
      titulo TEXT NOT NULL,
      descripcion TEXT NOT NULL,
      negocioid INTEGER NOT NULL,
      fecha TEXT NOT NULL
    , precio TEXT, imagen TEXT, tipopublicacion TEXT);
INSERT INTO publicaciones VALUES(1,'Jabon ','500 pesos',6,'2025-04-20 19:09:29',NULL,NULL,NULL);
INSERT INTO publicaciones VALUES(4,'Nuevas ofertas','Conectate mejor!',4,'2025-04-20 22:58:02','3','',NULL);
INSERT INTO publicaciones VALUES(6,'Rebaja de precio','Aprovechen ahora que rebajamos el precio',4,'2025-05-04 22:50:25','2$','','vendo');
INSERT INTO publicaciones VALUES(9,'Camisas','Camisas levi',1,'2025-05-05 18:39:53','200','','vendo');
INSERT INTO publicaciones VALUES(20,'Harina','Harina turca',1,'2025-05-05 18:45:27','3000','','busco');
INSERT INTO publicaciones VALUES(36,'Shorts','Shorts azules',1,'2025-05-05 19:42:17','333','','vendo');
CREATE TABLE inventario (
      id SERIAL PRIMARY KEY,
      negocioid INTEGER NOT NULL,
      nombre TEXT NOT NULL,
      categoria TEXT,
      cantidad INTEGER DEFAULT 0,
      precio REAL NOT NULL,
      unidad TEXT,
      descripcion TEXT,
      creado_en TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (negocioid) REFERENCES usuarios(id)
    );
INSERT INTO inventario VALUES(3,1,'Pantalones','Ropa y accesorios',10,300.0,'','Pantalone levi','2025-05-05 17:48:22');
INSERT INTO inventario VALUES(4,1,'Camisas','Ropa y accesorios',0,255.0,'','','2025-05-05 17:49:09');
INSERT INTO inventario VALUES(5,1,'Zapatos','Ropa y accesorios',7,3000.0,'','','2025-05-05 23:05:13');
CREATE TABLE interacciones (
      id SERIAL PRIMARY KEY,
      publicacionId INTEGER NOT NULL,
      tipo TEXT NOT NULL, -- 'interes', 'comentario', 'compartido'
      usuarioId INTEGER,
      fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE (publicacionId, tipo, usuarioId)
    );
INSERT INTO interacciones VALUES(1,35,'interes',1,'2025-05-05 19:21:31');
INSERT INTO interacciones VALUES(22,35,'comentario',1,'2025-05-05 19:32:44');
INSERT INTO interacciones VALUES(24,36,'interes',1,'2025-05-05 19:42:39');
INSERT INTO interacciones VALUES(26,36,'comentario',1,'2025-05-05 19:42:43');
INSERT INTO interacciones VALUES(76,6,'interes',1,'2025-05-05 20:47:15');
INSERT INTO interacciones VALUES(77,9,'interes',4,'2025-05-05 21:34:28');
INSERT INTO interacciones VALUES(78,20,'interes',4,'2025-05-05 21:34:29');
INSERT INTO interacciones VALUES(80,6,'interes',4,'2025-05-05 21:34:35');
INSERT INTO interacciones VALUES(81,4,'interes',4,'2025-05-05 21:34:37');
INSERT INTO interacciones VALUES(82,1,'interes',4,'2025-05-05 21:34:39');
INSERT INTO interacciones VALUES(83,36,'interes',4,'2025-05-05 21:35:20');
INSERT INTO interacciones VALUES(92,9,'interes',1,'2025-05-05 21:42:50');
INSERT INTO interacciones VALUES(119,20,'interes',2,'2025-05-05 22:48:47');
INSERT INTO interacciones VALUES(120,9,'interes',2,'2025-05-05 22:48:49');
INSERT INTO interacciones VALUES(121,36,'interes',2,'2025-05-05 22:49:03');
INSERT INTO interacciones VALUES(151,20,'interes',1,'2025-05-09 19:46:39');
INSERT INTO interacciones VALUES(154,1,'interes',1,'2025-05-10 13:39:37');
CREATE TABLE comentarios (
      id SERIAL PRIMARY KEY,
      publicacionId INTEGER NOT NULL,
      usuarioId INTEGER NOT NULL,
      texto TEXT NOT NULL,
      fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (publicacionId) REFERENCES publicaciones(id),
      FOREIGN KEY (usuarioId) REFERENCES usuarios(id)
    );
INSERT INTO comentarios VALUES(1,36,1,'estoy interesado','2025-05-05 22:17:18');
INSERT INTO comentarios VALUES(2,36,1,'direccion','2025-05-05 22:17:33');
CREATE TABLE movimientos (
      id SERIAL PRIMARY KEY,
      negocioid INTEGER NOT NULL,
      descripcion TEXT NOT NULL,
      monto REAL NOT NULL,
      tipo TEXT CHECK(tipo IN ('ingreso', 'egreso')) NOT NULL,
      fecha TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (negocioid) REFERENCES usuarios(id)
    );
INSERT INTO movimientos VALUES(3,1,'5 shorts',10.0,'egreso','2025-05-12 07:05:42');
INSERT INTO movimientos VALUES(4,1,'shorts',59.0,'ingreso','2025-05-12 07:05:57');
CREATE TABLE divisas (
      id SERIAL PRIMARY KEY,
      usuarioId INTEGER NOT NULL,
      tipo TEXT NOT NULL, -- 'compra' o 'venta'
      moneda TEXT NOT NULL, -- 'USD', 'EUR', 'MLC', etc.
      tasa REAL NOT NULL, -- tasa ofrecida
      cantidad REAL NOT NULL, -- cuánto desea comprar o vender
      municipio TEXT,
      provincia TEXT,
      fecha TEXT DEFAULT CURRENT_TIMESTAMP,
      contacto TEXT,
      FOREIGN KEY (usuarioId) REFERENCES usuarios(id)
    );
INSERT INTO divisas VALUES(2,3,'compra','USD',350.0,1000.0,'Santiago','Santiago','2025-05-14 00:51:11',NULL);
INSERT INTO divisas VALUES(3,1,'venta','USD',450.0,344.0,'Santiago','Santiago','2025-05-14 00:53:26',NULL);
INSERT INTO divisas VALUES(4,1,'venta','USD',300.0,200.0,'havana','havana','2025-05-14 03:51:36',NULL);
INSERT INTO divisas VALUES(5,3,'venta','EUR',300.0,100.0,'Santiago','Santiago','2025-05-14 16:33:25',NULL);
INSERT INTO divisas VALUES(6,3,'venta','US',300.0,800.0,'Sa','Sa','2025-05-14 16:34:34',NULL);
INSERT INTO divisas VALUES(7,3,'venta','USD',400.0,400.0,'s','s','2025-05-14 16:35:35',NULL);

