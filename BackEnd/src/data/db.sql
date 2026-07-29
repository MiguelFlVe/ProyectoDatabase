CREATE DATABASE IF NOT EXISTS proyectoFinalMiguel;

USE proyectoFinalMiguel;

CREATE TABLE IF NOT EXISTS roles (
    idRol INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion VARCHAR(300)
);

CREATE TABLE IF NOT EXISTS paises (
    idPais INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    iso VARCHAR(10) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS regiones (
    idRegion INT PRIMARY KEY AUTO_INCREMENT,
    idPais INT NOT NULL,
    FOREIGN KEY (idPais) REFERENCES paises(idPais),
    nombre VARCHAR(50) NOT NULL,
    tipoRegion VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS ciudades (
    idCiudad INT PRIMARY KEY AUTO_INCREMENT,
    idRegion INT NOT NULL,
    FOREIGN KEY (idRegion) REFERENCES regiones(idRegion),
    nombre VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS hospitales (
    idHospital INT PRIMARY KEY AUTO_INCREMENT,
    idCiudad INT NOT NULL,
    FOREIGN KEY (idCiudad) REFERENCES ciudades(idCiudad),
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(150),
    telefono VARCHAR(20),
    latitud DECIMAL(9,6),
    longitud DECIMAL(9,6),
    INDEX(nombre)
);

CREATE TABLE IF NOT EXISTS usuarios (
    idUsuario INT PRIMARY KEY AUTO_INCREMENT,
    idRol INT NOT NULL,
    FOREIGN KEY (idRol) REFERENCES roles(idRol),
    idHospital INT,
    FOREIGN KEY (idHospital) REFERENCES hospitales(idHospital),
    nombre VARCHAR(30) NOT NULL,
    apellido VARCHAR(30) NOT NULL,
    correo VARCHAR(100) NOT NULL UNIQUE,
    contraseña VARCHAR(255) NOT NULL,
    estado ENUM('Activo','Inactivo','Suspendido') DEFAULT 'Activo',
    fechaCreacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX(correo)
);

CREATE TABLE IF NOT EXISTS inventarioRecursos (
    idInventario INT PRIMARY KEY AUTO_INCREMENT,
    idHospital INT NOT NULL,
    FOREIGN KEY (idHospital) REFERENCES hospitales(idHospital)
);

CREATE TABLE IF NOT EXISTS recursoMedicos (
    idRecurso INT PRIMARY KEY AUTO_INCREMENT,
    idInventario INT NOT NULL,
    FOREIGN KEY (idInventario) REFERENCES inventarioRecursos(idInventario),
    nombre VARCHAR(50) NOT NULL,
    descripcion VARCHAR(200),
    categoria VARCHAR(50),
    cantidadTotal INT DEFAULT 0,
    cantidadDisponible INT DEFAULT 0,
    fechaActualizacion DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS estadoBrotes (
    idEstado INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS brotes (
    idBrote INT PRIMARY KEY AUTO_INCREMENT,
    idEstado INT NOT NULL,
    FOREIGN KEY (idEstado) REFERENCES estadoBrotes(idEstado),
    idCiudad INT NOT NULL,
    FOREIGN KEY (idCiudad) REFERENCES ciudades(idCiudad),
    nombre VARCHAR(100) NOT NULL,
    agentePatogeno VARCHAR(50) NOT NULL,
    fechaInicio DATETIME NOT NULL,
    fechaFin DATETIME NULL,
    descripcion VARCHAR(300)
);

CREATE TABLE IF NOT EXISTS casosReportados (
    idCaso INT PRIMARY KEY AUTO_INCREMENT,
    idBrote INT NOT NULL,
    FOREIGN KEY (idBrote) REFERENCES brotes(idBrote),
    fechaReporte DATETIME NOT NULL,
    casosConfirmados INT DEFAULT 0,
    casosSospechosos INT DEFAULT 0,
    fallecidos INT DEFAULT 0,
    recuperados INT DEFAULT 0,
    INDEX(fechaReporte)
);

INSERT INTO roles (nombre, descripcion) VALUES
('Administrador', 'Responsable de la gestión de usuarios, permisos y configuración general del sistema'),
('Médico', 'Encargado de registrar, atender y dar seguimiento a casos clínicos en hospitales'),
('Investigador', 'Analiza datos epidemiológicos, brotes y recursos médicos para generar reportes'),
('Usuario', 'Accede a información pública y consulta datos generales del sistema');

INSERT INTO paises (nombre, iso) VALUES
('Colombia', 'COL'),
('México', 'MEX'),
('Argentina', 'ARG'),
('Chile', 'CHL'),
('Perú', 'PER'),
('Brasil', 'BRA'),
('Ecuador', 'ECU'),
('Venezuela', 'VEN'),
('Uruguay', 'URY'),
('Paraguay', 'PRY'),
('Bolivia', 'BOL'),
('Costa Rica', 'CRI'),
('Panamá', 'PAN'),
('Guatemala', 'GTM'),
('El Salvador', 'SLV'),
('Honduras', 'HND'),
('Nicaragua', 'NIC'),
('Cuba', 'CUB'),
('República Dominicana', 'DOM'),
('Puerto Rico', 'PRI');

INSERT INTO regiones (idPais, nombre, tipoRegion) VALUES
-- Colombia
(1, 'Antioquia', 'Departamento'),
(1, 'Cundinamarca', 'Departamento'),
-- México
(2, 'Jalisco', 'Estado'),
(2, 'Nuevo León', 'Estado'),
-- Argentina
(3, 'Buenos Aires', 'Provincia'),
(3, 'Córdoba', 'Provincia'),
-- Chile
(4, 'Región Metropolitana', 'Región'),
(4, 'Valparaíso', 'Región'),
-- Perú
(5, 'Lima', 'Departamento'),
(5, 'Cusco', 'Departamento'),
-- Brasil
(6, 'São Paulo', 'Estado'),
(6, 'Rio de Janeiro', 'Estado'),
-- Ecuador
(7, 'Pichincha', 'Provincia'),
(7, 'Guayas', 'Provincia'),
-- Venezuela
(8, 'Distrito Capital', 'Estado'),
(8, 'Zulia', 'Estado'),
-- Uruguay
(9, 'Montevideo', 'Departamento'),
(9, 'Canelones', 'Departamento'),
-- Paraguay
(10, 'Central', 'Departamento'),
(10, 'Alto Paraná', 'Departamento'),
-- Bolivia
(11, 'La Paz', 'Departamento'),
(11, 'Cochabamba', 'Departamento'),
-- Costa Rica
(12, 'San José', 'Provincia'),
(12, 'Alajuela', 'Provincia'),
-- Panamá
(13, 'Panamá', 'Provincia'),
(13, 'Colón', 'Provincia'),
-- Guatemala
(14, 'Guatemala', 'Departamento'),
(14, 'Quetzaltenango', 'Departamento'),
-- El Salvador
(15, 'San Salvador', 'Departamento'),
(15, 'Santa Ana', 'Departamento'),
-- Honduras
(16, 'Francisco Morazán', 'Departamento'),
(16, 'Cortés', 'Departamento'),
-- Nicaragua
(17, 'Managua', 'Departamento'),
(17, 'León', 'Departamento'),
-- Cuba
(18, 'La Habana', 'Provincia'),
(18, 'Santiago de Cuba', 'Provincia'),
-- República Dominicana
(19, 'Distrito Nacional', 'Provincia'),
(19, 'Santiago', 'Provincia'),
-- Puerto Rico
(20, 'San Juan', 'Municipio'),
(20, 'Ponce', 'Municipio');


INSERT INTO ciudades (idRegion, nombre) VALUES
-- Colombia
(1, 'Medellín'),
(2, 'Bogotá'),
-- México
(3, 'Guadalajara'),
(4, 'Monterrey'),
-- Argentina
(5, 'La Plata'),
(6, 'Córdoba'),
-- Chile
(7, 'Santiago'),
(8, 'Valparaíso'),
-- Perú
(9, 'Lima'),
(10, 'Cusco'),
-- Brasil
(11, 'São Paulo'),
(12, 'Rio de Janeiro'),
-- Ecuador
(13, 'Quito'),
(14, 'Guayaquil'),
-- Venezuela
(15, 'Caracas'),
(16, 'Maracaibo'),
-- Uruguay
(17, 'Montevideo'),
(18, 'Canelones'),
-- Paraguay
(19, 'Asunción'),
(20, 'Ciudad del Este'),
-- Bolivia
(21, 'La Paz'),
(22, 'Cochabamba'),
-- Costa Rica
(23, 'San José'),
(24, 'Alajuela'),
-- Panamá
(25, 'Ciudad de Panamá'),
(26, 'Colón'),
-- Guatemala
(27, 'Ciudad de Guatemala'),
(28, 'Quetzaltenango'),
-- El Salvador
(29, 'San Salvador'),
(30, 'Santa Ana'),
-- Honduras
(31, 'Tegucigalpa'),
(32, 'San Pedro Sula'),
-- Nicaragua
(33, 'Managua'),
(34, 'León'),
-- Cuba
(35, 'La Habana'),
(36, 'Santiago de Cuba'),
-- República Dominicana
(37, 'Santo Domingo'),
(38, 'Santiago de los Caballeros'),
-- Puerto Rico
(39, 'San Juan'),
(40, 'Ponce');

INSERT INTO hospitales (idCiudad, nombre, direccion, telefono, latitud, longitud) VALUES
-- Colombia
(1, 'Hospital General de Medellín', 'Calle 50 #40-30', '6041234567', 6.2442, -75.5812),
(2, 'Hospital Universitario de Bogotá', 'Carrera 7 #32-12', '6017654321', 4.7110, -74.0721),
-- México
(3, 'Hospital Civil de Guadalajara', 'Av. Juárez #123', '3312345678', 20.6597, -103.3496),
(4, 'Hospital Universitario de Monterrey', 'Av. Constitución #456', '8187654321', 25.6866, -100.3161),
-- Argentina
(5, 'Hospital San Martín de La Plata', 'Calle 1 #234', '2217654321', -34.9214, -57.9545),
(6, 'Hospital Córdoba Central', 'Av. Colón #567', '3511234567', -31.4201, -64.1888),
-- Chile
(7, 'Hospital Clínico de Santiago', 'Av. Libertador #1010', '226543210', -33.4489, -70.6693),
(8, 'Hospital Carlos Van Buren', 'Av. Argentina #2020', '322345678', -33.0458, -71.6197),
-- Perú
(9, 'Hospital Nacional de Lima', 'Av. Grau #4040', '112345678', -12.0464, -77.0428),
(10, 'Hospital Regional del Cusco', 'Av. Cultura #5050', '842345678', -13.5319, -71.9675),
-- Brasil
(11, 'Hospital das Clínicas de São Paulo', 'Av. Dr. Arnaldo #7070', '1123456789', -23.5505, -46.6333),
(12, 'Hospital Universitário do Rio de Janeiro', 'Av. Atlântica #8080', '2123456789', -22.9068, -43.1729),
-- Ecuador
(13, 'Hospital Eugenio Espejo de Quito', 'Av. 10 de Agosto #111', '223456789', -0.1807, -78.4678),
(14, 'Hospital Universitario de Guayaquil', 'Av. 9 de Octubre #222', '423456789', -2.1709, -79.9224),
-- Venezuela
(15, 'Hospital Universitario de Caracas', 'Av. Libertador #444', '2123456789', 10.4806, -66.9036),
(16, 'Hospital Universitario de Maracaibo', 'Av. Delicias #555', '2623456789', 10.6545, -71.6500),
-- Uruguay
(17, 'Hospital Maciel de Montevideo', 'Calle 18 de Julio #777', '229876543', -34.9011, -56.1645),
(18, 'Hospital de Canelones', 'Av. Artigas #888', '229123456', -34.7264, -56.2191),
-- Paraguay
(19, 'Hospital Nacional de Asunción', 'Av. España #101', '212345678', -25.2637, -57.5759),
(20, 'Hospital Regional de Ciudad del Este', 'Av. San Blas #202', '612345678', -25.5097, -54.6111),
-- Bolivia
(21, 'Hospital de Clínicas de La Paz', 'Av. Arce #404', '221234567', -16.5000, -68.1500),
(22, 'Hospital Viedma de Cochabamba', 'Av. Aroma #505', '442345678', -17.3895, -66.1568),
-- Costa Rica
(23, 'Hospital San Juan de Dios', 'Av. Central #707', '222345678', 9.9281, -84.0907),
(24, 'Hospital de Alajuela', 'Av. Central #808', '242345678', 10.0162, -84.2116),
-- Panamá
(25, 'Hospital Santo Tomás de Ciudad de Panamá', 'Av. Balboa #1010', '5071234567', 8.9833, -79.5167),
(26, 'Hospital Manuel Amador Guerrero de Colón', 'Av. Central #1111', '5077654321', 9.3586, -79.9000),
-- Guatemala
(27, 'Hospital Roosevelt de Ciudad de Guatemala', 'Av. Roosevelt #1313', '5021234567', 14.6349, -90.5069),
(28, 'Hospital Regional de Quetzaltenango', 'Av. Central #1414', '5027654321', 14.8333, -91.5167),
-- El Salvador
(29, 'Hospital Rosales de San Salvador', 'Av. España #1616', '5031234567', 13.6929, -89.2182),
(30, 'Hospital Regional de Santa Ana', 'Av. Central #1717', '5037654321', 13.9942, -89.5597),
-- Honduras
(31, 'Hospital Escuela de Tegucigalpa', 'Av. Central #1919', '5041234567', 14.0723, -87.1921),
(32, 'Hospital Leonardo Martínez de San Pedro Sula', 'Av. Central #2020', '5047654321', 15.5000, -88.0333),
-- Nicaragua
(33, 'Hospital Manolo Morales de Managua', 'Av. Central #2222', '5051234567', 12.1333, -86.2500),
(34, 'Hospital Escuela de León', 'Av. Central #2323', '5057654321', 12.4333, -86.8833),
-- Cuba
(35, 'Hospital Calixto García de La Habana', 'Av. Universidad #2525', '5371234567', 23.1136, -82.3666),
(36, 'Hospital Regional de Santiago de Cuba', 'Av. Garzón #2626', '5327654321', 20.0208, -75.8219),
-- República Dominicana
(37, 'Hospital General de Santo Domingo', 'Av. Máximo Gómez #2828', '8091234567', 18.4861, -69.9312),
(38, 'Hospital Regional de Santiago de los Caballeros', 'Av. Juan Pablo Duarte #2929', '8097654321', 19.4500, -70.7000),
-- Puerto Rico
(39, 'Hospital Universitario de San Juan', 'Av. Ponce de León #3131', '7871234567', 18.4655, -66.1057),
(40, 'Hospital Damas de Ponce', 'Av. Hostos #3232', '7877654321', 17.9760, -66.6141);

INSERT INTO usuarios (idRol, idHospital, nombre, apellido, correo, contraseña, estado, fechaCreacion) VALUES
-- El único dato real
(1, 1, 'Miguel', 'Flórez', 'miguelfv10@hotmail.com', 'NoVoyAPonerUnaReal', 'Activo', NOW()),
-- Colombia
(1, 1, 'Carlos', 'Pérez', 'carlos.perez@hospital.com', 'MedellinAdmin', 'Activo', NOW()),
(2, 1, 'Laura', 'Gómez', 'laura.gomez@hospital.com', 'MedellinMedico', 'Activo', NOW()),
(3, 2, 'Andrés', 'Moreno', 'andres.moreno@hospital.com', 'BogotaInvestigador', 'Activo', NOW()),
(4, 2, 'María', 'Gómez', 'maria.gomez@hospital.com', 'BogotaUsuario', 'Activo', NOW()),
-- México
(1, 3, 'José', 'Ramírez', 'jose.ramirez@hospital.com', 'GuadalajaraAdmin', 'Activo', NOW()),
(2, 3, 'Juan', 'López', 'juan.lopez@hospital.com', 'GuadalajaraMedico', 'Activo', NOW()),
(3, 4, 'Laura', 'Castro', 'laura.castro@hospital.com', 'MonterreyInvestigador', 'Activo', NOW()),
(4, 4, 'Diego', 'Fernández', 'diego.fernandez@hospital.com', 'MonterreyUsuario', 'Activo', NOW()),
-- Argentina
(1, 5, 'Patricia', 'Ríos', 'patricia.rios@hospital.com', 'LaPlataAdmin', 'Activo', NOW()),
(2, 5, 'Fernando', 'Suárez', 'fernando.suarez@hospital.com', 'LaPlataMedico', 'Activo', NOW()),
(3, 6, 'Gabriela', 'Torres', 'gabriela.torres@hospital.com', 'CordobaInvestigador', 'Activo', NOW()),
(4, 6, 'Mónica', 'Salazar', 'monica.salazar@hospital.com', 'CordobaUsuario', 'Activo', NOW()),
-- Chile
(1, 7, 'Ricardo', 'Mendoza', 'ricardo.mendoza@hospital.com', 'SantiagoAdmin', 'Activo', NOW()),
(2, 7, 'Valeria', 'Jiménez', 'valeria.jimenez@hospital.com', 'SantiagoMedico', 'Activo', NOW()),
(3, 8, 'Jorge', 'Silva', 'jorge.silva@hospital.com', 'ValparaisoInvestigador', 'Activo', NOW()),
(4, 8, 'Camila', 'Ortega', 'camila.ortega@hospital.com', 'ValparaisoUsuario', 'Activo', NOW()),
-- Perú
(1, 9, 'Esteban', 'García', 'esteban.garcia@hospital.com', 'LimaAdmin', 'Activo', NOW()),
(2, 9, 'Claudia', 'Vargas', 'claudia.vargas@hospital.com', 'LimaMedico', 'Activo', NOW()),
(3, 10, 'Luis', 'Rodríguez', 'luis.rodriguez@hospital.com', 'CuscoInvestigador', 'Activo', NOW()),
(4, 10, 'Ana', 'Martínez', 'ana.martinez@hospital.com', 'CuscoUsuario', 'Activo', NOW()),
-- Brasil
(1, 11, 'Pedro', 'Ramírez', 'pedro.ramirez@hospital.com', 'SaoPauloAdmin', 'Activo', NOW()),
(2, 11, 'Sofía', 'Hernández', 'sofia.hernandez@hospital.com', 'SaoPauloMedico', 'Activo', NOW()),
(3, 12, 'Claudio', 'Silva', 'claudio.silva@hospital.com', 'RioInvestigador', 'Activo', NOW()),
(4, 12, 'Mariana', 'Costa', 'mariana.costa@hospital.com', 'RioUsuario', 'Activo', NOW()),
-- Ecuador
(1, 13, 'Daniel', 'Espinoza', 'daniel.espinoza@hospital.com', 'QuitoAdmin', 'Activo', NOW()),
(2, 13, 'Paola', 'Reyes', 'paola.reyes@hospital.com', 'QuitoMedico', 'Activo', NOW()),
(3, 14, 'Hugo', 'Martínez', 'hugo.martinez@hospital.com', 'GuayaquilInvestigador', 'Activo', NOW()),
(4, 14, 'Carolina', 'Vega', 'carolina.vega@hospital.com', 'GuayaquilUsuario', 'Activo', NOW()),
-- Venezuela
(1, 15, 'Miguel', 'Santos', 'miguel.santos@hospital.com', 'CaracasAdmin', 'Activo', NOW()),
(2, 15, 'Natalia', 'Pérez', 'natalia.perez@hospital.com', 'CaracasMedico', 'Activo', NOW()),
(3, 16, 'José', 'García', 'jose.garcia@hospital.com', 'MaracaiboInvestigador', 'Activo', NOW()),
(4, 16, 'Andrea', 'Morales', 'andrea.morales@hospital.com', 'MaracaiboUsuario', 'Activo', NOW()),
-- Uruguay
(1, 17, 'Martín', 'López', 'martin.lopez@hospital.com', 'MontevideoAdmin', 'Activo', NOW()),
(2, 17, 'Lucía', 'Fernández', 'lucia.fernandez@hospital.com', 'MontevideoMedico', 'Activo', NOW()),
(3, 18, 'Diego', 'Suárez', 'diego.suarez@hospital.com', 'CanelonesInvestigador', 'Activo', NOW()),
(4, 18, 'Valentina', 'Ríos', 'valentina.rios@hospital.com', 'CanelonesUsuario', 'Activo', NOW()),
-- Paraguay
(1, 19, 'Carlos', 'Benítez', 'carlos.benitez@hospital.com', 'AsuncionAdmin', 'Activo', NOW()),
(2, 19, 'María', 'González', 'maria.gonzalez@hospital.com', 'AsuncionMedico', 'Activo', NOW()),
(3, 20, 'Luis', 'Ortiz', 'luis.ortiz@hospital.com', 'CiudadEsteInvestigador', 'Activo', NOW()),
(4, 20, 'Ana', 'Ramírez', 'ana.ramirez@hospital.com', 'CiudadEsteUsuario', 'Activo', NOW()),
-- Bolivia
(1, 21, 'Jorge', 'Flores', 'jorge.flores@hospital.com', 'LaPazAdmin', 'Activo', NOW()),
(2, 21, 'Claudia', 'Mendoza', 'claudia.mendoza@hospital.com', 'LaPazMedico', 'Activo', NOW()),
(3, 22, 'Romeo', 'Salazar', 'romeo.salazar@hospital.com', 'CochabambaInvestigador', 'Activo', NOW()),
(4, 22, 'Yeimi', 'Vargas', 'yeimi.vargas@hospital.com', 'CochabambaUsuario', 'Activo', NOW()),
-- Costa Rica
(1, 23, 'Dairo', 'Jiménez', 'dairo.jimenez@hospital.com', 'SanJoseAdmin', 'Activo', NOW()),
(2, 23, 'Pamela', 'Castro', 'pamela.castro@hospital.com', 'SanJoseMedico', 'Activo', NOW()),
(3, 24, 'Hector', 'Fernández', 'hector.fernandez@hospital.com', 'AlajuelaInvestigador', 'Activo', NOW()),
(4, 24, 'Carla', 'Morales', 'carla.morales@hospital.com', 'AlajuelaUsuario', 'Activo', NOW()),
-- Panamá
(1, 25, 'Mauricio', 'Torres', 'mauricio.torres@hospital.com', 'PanamaAdmin', 'Activo', NOW()),
(2, 25, 'Nicole', 'Reyes', 'nicole.reyes@hospital.com', 'PanamaMedico', 'Activo', NOW()),
(3, 26, 'John', 'Martínez', 'john.martinez@hospital.com', 'ColonInvestigador', 'Activo', NOW()),
(4, 26, 'Irina', 'Gómez', 'irina.gomez@hospital.com', 'ColonUsuario', 'Activo', NOW()),
-- Guatemala
(1, 27, 'Marco', 'Santos', 'marco.santos@hospital.com', 'GuatemalaAdmin', 'Activo', NOW()),
(2, 27, 'Luz', 'Pérez', 'luz.perez@hospital.com', 'GuatemalaMedico', 'Activo', NOW()),
(3, 28, 'Danilo', 'Moreno', 'danilo.moreno@hospital.com', 'QuetzaltenangoInvestigador', 'Activo', NOW()),
(4, 28, 'Andrea', 'Jiménez', 'andrea.jimenez@hospital.com', 'QuetzaltenangoUsuario', 'Activo', NOW()),
-- El Salvador
(1, 29, 'Victor', 'García', 'victor.garcia@hospital.com', 'SanSalvadorAdmin', 'Activo', NOW()),
(2, 29, 'Carmen', 'López', 'carmen.lopez@hospital.com', 'SanSalvadorMedico', 'Activo', NOW()),
(3, 30, 'Luis', 'Hernández', 'luis.hernandez@hospital.com', 'SantaAnaInvestigador', 'Activo', NOW()),
(4, 30, 'Gisella', 'Martínez', 'gisella.martinez@hospital.com', 'SantaAnaUsuario', 'Activo', NOW()),
-- Honduras
(1, 31, 'Carlos', 'García', 'carlos.garcia@hospital.com', 'TegucigalpaAdmin', 'Activo', NOW()),
(2, 31, 'María', 'López', 'maria.lopez@hospital.com', 'TegucigalpaMedico', 'Activo', NOW()),
(3, 32, 'Juan', 'Hernández', 'juan.hernandez@hospital.com', 'SanPedroInvestigador', 'Activo', NOW()),
(4, 32, 'Maira', 'Martínez', 'maira.martinez@hospital.com', 'SanPedroUsuario', 'Activo', NOW()),
-- Nicaragua
(1, 33, 'Brian', 'Flores', 'brian.flores@hospital.com', 'ManaguaAdmin', 'Activo', NOW()),
(2, 33, 'Clara', 'Mendoza', 'clara.mendoza@hospital.com', 'ManaguaMedico', 'Activo', NOW()),
(3, 34, 'Ricardo', 'Salazar', 'ricardo.salazar@hospital.com', 'LeonInvestigador', 'Activo', NOW()),
(4, 34, 'Gabriela', 'Vargas', 'gabriela.vargas@hospital.com', 'LeonUsuario', 'Activo', NOW()),
-- Cuba
(1, 35, 'Daniel', 'Jiménez', 'daniel.jimenez@hospital.com', 'HabanaAdmin', 'Activo', NOW()),
(2, 35, 'Paola', 'Castro', 'paola.castro@hospital.com', 'HabanaMedico', 'Activo', NOW()),
(3, 36, 'Hugo', 'Fernández', 'hugo.fernandez@hospital.com', 'SantiagoCubaInvestigador', 'Activo', NOW()),
(4, 36, 'Carolina', 'Morales', 'carolina.morales@hospital.com', 'SantiagoCubaUsuario', 'Activo', NOW()),
-- República Dominicana
(1, 37, 'Miguel', 'Torres', 'miguel.torres@hospital.com', 'SantoDomingoAdmin', 'Activo', NOW()),
(2, 37, 'Natalia', 'Reyes', 'natalia.reyes@hospital.com', 'SantoDomingoMedico', 'Activo', NOW()),
(3, 38, 'José', 'Martínez', 'jose.martinez@hospital.com', 'SantiagoRDInvestigador', 'Activo', NOW()),
(4, 38, 'Andrea', 'Gómez', 'andrea.gomez@hospital.com', 'SantiagoRDUsuario', 'Activo', NOW()),
-- Puerto Rico
(1, 39, 'Martín', 'Santos', 'martin.santos@hospital.com', 'SanJuanAdmin', 'Activo', NOW()),
(2, 39, 'Lucía', 'Pérez', 'lucia.perez@hospital.com', 'SanJuanMedico', 'Activo', NOW()),
(3, 40, 'Diego', 'Moreno', 'diego.moreno@hospital.com', 'PonceInvestigador', 'Activo', NOW()),
(4, 40, 'Laura', 'Jiménez', 'laura.jimenez@hospital.com', 'PonceUsuario', 'Activo', NOW());

-- Crear un inventario para cada hospital automáticamente
INSERT INTO inventarioRecursos (idHospital)
SELECT idHospital FROM hospitales;

INSERT INTO recursoMedicos (idInventario, nombre, descripcion, categoria, cantidadTotal, cantidadDisponible, fechaActualizacion) VALUES
-- Hospital 1
(1, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 50, 45, NOW()),
(1, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2000, 1800, NOW()),
(1, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3000, 2800, NOW()),
-- Hospital 2
(2, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 40, 36, NOW()),
(2, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1800, 1600, NOW()),
(2, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 2800, 2600, NOW()),
-- Hospital 3
(3, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 55, 50, NOW()),
(3, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2200, 2000, NOW()),
(3, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3500, 3300, NOW()),
-- Hospital 4
(4, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 35, 32, NOW()),
(4, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1600, 1400, NOW()),
(4, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 2700, 2500, NOW()),
-- Hospital 5
(5, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 60, 55, NOW()),
(5, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2400, 2200, NOW()),
(5, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3800, 3600, NOW()),
-- Hospital 6
(6, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 42, 38, NOW()),
(6, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1900, 1700, NOW()),
(6, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3100, 2900, NOW()),
-- Hospital 7
(7, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 48, 44, NOW()),
(7, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2000, 1800, NOW()),
(7, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3300, 3100, NOW()),
-- Hospital 8
(8, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 36, 32, NOW()),
(8, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1700, 1500, NOW()),
(8, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 2800, 2600, NOW()),
-- Hospital 9
(9, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 55, 50, NOW()),
(9, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2200, 2000, NOW()),
(9, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3600, 3400, NOW()),
-- Hospital 10
(10, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 39, 35, NOW()),
(10, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1800, 1600, NOW()),
(10, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 2900, 2700, NOW()),
-- Hospital 11
(11, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 50, 46, NOW()),
(11, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2100, 1900, NOW()),
(11, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3400, 3200, NOW()),
-- Hospital 12
(12, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 37, 33, NOW()),
(12, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1750, 1550, NOW()),
(12, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 2700, 2500, NOW()),
-- Hospital 13
(13, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 58, 53, NOW()),
(13, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2300, 2100, NOW()),
(13, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3800, 3600, NOW()),
-- Hospital 14
(14, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 41, 37, NOW()),
(14, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1850, 1650, NOW()),
(14, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3000, 2800, NOW()),
-- Hospital 15
(15, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 53, 48, NOW()),
(15, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2250, 2050, NOW()),
(15, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3700, 3500, NOW()),
-- Hospital 16
(16, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 44, 40, NOW()),
(16, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1950, 1750, NOW()),
(16, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3200, 3000, NOW()),
-- Hospital 17
(17, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 52, 47, NOW()),
(17, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2150, 1950, NOW()),
(17, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3500, 3300, NOW()),
-- Hospital 18
(18, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 38, 34, NOW()),
(18, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1750, 1550, NOW()),
(18, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 2800, 2600, NOW()),
-- Hospital 19
(19, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 57, 52, NOW()),
(19, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2250, 2050, NOW()),
(19, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3700, 3500, NOW()),
-- Hospital 20
(20, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 40, 36, NOW()),
(20, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1850, 1650, NOW()),
(20, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3000, 2800, NOW()),
-- Hospital 21
(21, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 49, 45, NOW()),
(21, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2050, 1850, NOW()),
(21, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3400, 3200, NOW()),
-- Hospital 22
(22, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 35, 31, NOW()),
(22, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1700, 1500, NOW()),
(22, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 2700, 2500, NOW()),
-- Hospital 23
(23, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 60, 55, NOW()),
(23, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2400, 2200, NOW()),
(23, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3900, 3700, NOW()),
-- Hospital 24
(24, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 42, 38, NOW()),
(24, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1900, 1700, NOW()),
(24, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3100, 2900, NOW()),
-- Hospital 25
(25, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 55, 50, NOW()),
(25, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2200, 2000, NOW()),
(25, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3600, 3400, NOW()),
-- Hospital 26
(26, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 43, 39, NOW()),
(26, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1850, 1650, NOW()),
(26, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3100, 2900, NOW()),
-- Hospital 27
(27, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 51, 46, NOW()),
(27, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2150, 1950, NOW()),
(27, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3500, 3300, NOW()),
-- Hospital 28
(28, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 37, 33, NOW()),
(28, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1750, 1550, NOW()),
(28, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 2800, 2600, NOW()),
-- Hospital 29
(29, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 56, 51, NOW()),
(29, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2250, 2050, NOW()),
(29, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3700, 3500, NOW()),
-- Hospital 30
(30, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 41, 37, NOW()),
(30, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1850, 1650, NOW()),
(30, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3000, 2800, NOW()),
-- Hospital 31
(31, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 47, 43, NOW()),
(31, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2050, 1850, NOW()),
(31, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3400, 3200, NOW()),
-- Hospital 32
(32, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 34, 30, NOW()),
(32, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1700, 1500, NOW()),
(32, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 2700, 2500, NOW()),
-- Hospital 33
(33, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 59, 54, NOW()),
(33, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2350, 2150, NOW()),
(33, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3900, 3700, NOW()),
-- Hospital 34
(34, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 42, 38, NOW()),
(34, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1900, 1700, NOW()),
(34, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3100, 2900, NOW()),
-- Hospital 35
(35, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 54, 49, NOW()),
(35, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2200, 2000, NOW()),
(35, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3600, 3400, NOW()),
-- Hospital 36
(36, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 39, 35, NOW()),
(36, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1800, 1600, NOW()),
(36, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3000, 2800, NOW()),
-- Hospital 37
(37, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 52, 47, NOW()),
(37, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2200, 2000, NOW()),
(37, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3600, 3400, NOW()),
-- Hospital 38
(38, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 36, 32, NOW()),
(38, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1700, 1500, NOW()),
(38, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 2800, 2600, NOW()),
-- Hospital 39
(39, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 58, 53, NOW()),
(39, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 2350, 2150, NOW()),
(39, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3900, 3700, NOW()),
-- Hospital 40
(40, 'Respiradores', 'Equipo de soporte vital', 'Equipos', 41, 37, NOW()),
(40, 'Mascarillas N95', 'Protección respiratoria', 'Insumos', 1850, 1650, NOW()),
(40, 'Medicamentos analgésicos', 'Tratamiento de síntomas comunes', 'Medicamentos', 3100, 2900, NOW());

INSERT INTO estadoBrotes (nombre) VALUES
('Activo'),
('En investigación'),
('En control'),
('Controlado'),
('Erradicado'),
('Rebrote'),
('Latente'),
('Finalizado');

INSERT INTO brotes (idEstado, idCiudad, nombre, agentePatogeno, fechaInicio, fechaFin, descripcion) VALUES
(1, 1, 'Influenza en Medellín', 'Influenza', NOW(), NULL, 'Casos de influenza detectados en Hospital General de Medellín'),
(2, 2, 'COVID-19 en Bogotá', 'COVID-19', NOW(), NULL, 'Brote de COVID-19 en Hospital Universitario de Bogotá en investigación'),
(3, 3, 'Dengue en Guadalajara', 'Dengue', NOW(), NULL, 'Casos de dengue bajo control en Hospital Civil de Guadalajara'),
(4, 4, 'Zika en Monterrey', 'Zika', NOW(), NULL, 'Casos de Zika en Hospital Universitario de Monterrey en proceso de control'),
(5, 5, 'Chikungunya en La Plata', 'Chikungunya', NOW(), NULL, 'Brote de Chikungunya erradicado en Hospital San Martín de La Plata'),
(6, 6, 'Tuberculosis en Córdoba', 'Tuberculosis', NOW(), NULL, 'Rebrote de tuberculosis en Hospital Córdoba Central'),
(7, 7, 'Sarampión en Santiago', 'Sarampión', NOW(), NULL, 'Casos de sarampión latentes en Hospital Clínico de Santiago'),
(8, 8, 'Hepatitis en Valparaíso', 'Hepatitis', NOW(), NULL, 'Brote de hepatitis finalizado en Hospital Carlos Van Buren'),
(1, 9, 'Influenza en Lima', 'Influenza', NOW(), NULL, 'Nuevo brote de influenza en Hospital Nacional de Lima'),
(2, 10, 'COVID-19 en Cusco', 'COVID-19', NOW(), NULL, 'Casos de COVID-19 en Hospital Regional del Cusco en investigación'),
(3, 11, 'Casos de Influenza en São Paulo', 'Influenza', NOW(), NULL, 'Brote de influenza en Hospital das Clínicas de São Paulo bajo control'),
(4, 12, 'COVID-19 en Río de Janeiro', 'COVID-19', NOW(), NULL, 'Casos de COVID-19 en Hospital Universitário do Rio de Janeiro en proceso de control'),
(5, 13, 'Dengue en Quito', 'Dengue', NOW(), NULL, 'Brote de dengue erradicado en Hospital Eugenio Espejo de Quito'),
(6, 14, 'Zika en Guayaquil', 'Zika', NOW(), NULL, 'Rebrote de Zika en Hospital Universitario de Guayaquil'),
(7, 15, 'Tuberculosis en Caracas', 'Tuberculosis', NOW(), NULL, 'Casos de tuberculosis latentes en Hospital Universitario de Caracas'),
(8, 16, 'Sarampión en Maracaibo', 'Sarampión', NOW(), NULL, 'Brote de sarampión finalizado en Hospital Universitario de Maracaibo'),
(1, 17, 'Hepatitis en Montevideo', 'Hepatitis', NOW(), NULL, 'Nuevo brote de hepatitis en Hospital Maciel de Montevideo'),
(2, 18, 'Influenza en Canelones', 'Influenza', NOW(), NULL, 'Casos de influenza en Hospital de Canelones en investigación'),
(3, 19, 'COVID-19 en Asunción', 'COVID-19', NOW(), NULL, 'Brote de COVID-19 bajo control en Hospital Nacional de Asunción'),
(4, 20, 'Dengue en Ciudad del Este', 'Dengue', NOW(), NULL, 'Casos de dengue en Hospital Regional de Ciudad del Este en proceso de control'),
(5, 21, 'Influenza en La Paz', 'Influenza', NOW(), NULL, 'Casos de influenza en Hospital de Clínicas de La Paz'),
(6, 22, 'COVID-19 en Cochabamba', 'COVID-19', NOW(), NULL, 'Rebrote de COVID-19 en Hospital Viedma de Cochabamba'),
(7, 23, 'Dengue en San José', 'Dengue', NOW(), NULL, 'Casos de dengue latentes en Hospital San Juan de Dios'),
(8, 24, 'Zika en Alajuela', 'Zika', NOW(), NULL, 'Brote de Zika finalizado en Hospital de Alajuela'),
(1, 25, 'Chikungunya en Ciudad de Panamá', 'Chikungunya', NOW(), NULL, 'Nuevo brote de Chikungunya en Hospital Santo Tomás'),
(2, 26, 'Tuberculosis en Colón', 'Tuberculosis', NOW(), NULL, 'Casos de tuberculosis en investigación en Hospital Manuel Amador Guerrero'),
(3, 27, 'Sarampión en Ciudad de Guatemala', 'Sarampión', NOW(), NULL, 'Brote de sarampión bajo control en Hospital Roosevelt'),
(4, 28, 'Hepatitis en Quetzaltenango', 'Hepatitis', NOW(), NULL, 'Casos de hepatitis en proceso de control en Hospital Regional de Quetzaltenango'),
(5, 29, 'Influenza en San Salvador', 'Influenza', NOW(), NULL, 'Brote de influenza erradicado en Hospital Rosales de San Salvador'),
(6, 30, 'COVID-19 en Santa Ana', 'COVID-19', NOW(), NULL, 'Rebrote de COVID-19 en Hospital Regional de Santa Ana'),
(7, 31, 'Influenza en Tegucigalpa', 'Influenza', NOW(), NULL, 'Casos de influenza latentes en Hospital Escuela de Tegucigalpa'),
(8, 32, 'COVID-19 en San Pedro Sula', 'COVID-19', NOW(), NULL, 'Brote de COVID-19 finalizado en Hospital Leonardo Martínez'),
(1, 33, 'Dengue en Managua', 'Dengue', NOW(), NULL, 'Nuevo brote de dengue en Hospital Manolo Morales'),
(2, 34, 'Zika en León', 'Zika', NOW(), NULL, 'Casos de Zika en investigación en Hospital Escuela de León'),
(3, 35, 'Chikungunya en La Habana', 'Chikungunya', NOW(), NULL, 'Brote de Chikungunya bajo control en Hospital Calixto García'),
(4, 36, 'Tuberculosis en Santiago de Cuba', 'Tuberculosis', NOW(), NULL, 'Casos de tuberculosis en proceso de control en Hospital Regional de Santiago de Cuba'),
(5, 37, 'Sarampión en Santo Domingo', 'Sarampión', NOW(), NULL, 'Brote de sarampión erradicado en Hospital General de Santo Domingo'),
(6, 38, 'Hepatitis en Santiago de los Caballeros', 'Hepatitis', NOW(), NULL, 'Rebrote de hepatitis en Hospital Regional de Santiago de los Caballeros'),
(7, 39, 'Influenza en San Juan', 'Influenza', NOW(), NULL, 'Casos de influenza latentes en Hospital Universitario de San Juan'),
(8, 40, 'COVID-19 en Ponce', 'COVID-19', NOW(), NULL, 'Brote de COVID-19 finalizado en Hospital Damas de Ponce');

INSERT INTO casosReportados (idBrote, fechaReporte, casosConfirmados, casosSospechosos, fallecidos, recuperados) VALUES
(1, NOW(), 120, 30, 5, 80),
(2, NOW(), 200, 50, 12, 150),
(3, NOW(), 90, 20, 3, 60),
(4, NOW(), 75, 15, 2, 50),
(5, NOW(), 60, 10, 1, 55),
(6, NOW(), 40, 8, 4, 20),
(7, NOW(), 110, 25, 6, 70),
(8, NOW(), 95, 18, 2, 60),
(9, NOW(), 150, 40, 10, 100),
(10, NOW(), 80, 12, 3, 50),
(11, NOW(), 130, 35, 7, 90),
(12, NOW(), 210, 55, 15, 160),
(13, NOW(), 85, 22, 2, 65),
(14, NOW(), 70, 14, 1, 50),
(15, NOW(), 65, 12, 2, 58),
(16, NOW(), 45, 9, 3, 25),
(17, NOW(), 115, 28, 5, 75),
(18, NOW(), 100, 20, 4, 68),
(19, NOW(), 155, 42, 11, 105),
(20, NOW(), 82, 15, 2, 55),
(21, NOW(), 125, 32, 6, 85),
(22, NOW(), 205, 52, 14, 155),
(23, NOW(), 88, 19, 3, 62),
(24, NOW(), 72, 13, 1, 52),
(25, NOW(), 68, 11, 2, 60),
(26, NOW(), 47, 10, 3, 28),
(27, NOW(), 118, 26, 6, 78),
(28, NOW(), 102, 21, 4, 70),
(29, NOW(), 160, 45, 12, 110),
(30, NOW(), 85, 16, 2, 58),
(31, NOW(), 128, 33, 7, 88),
(32, NOW(), 215, 57, 16, 165),
(33, NOW(), 92, 23, 3, 66),
(34, NOW(), 74, 14, 2, 54),
(35, NOW(), 69, 12, 2, 61),
(36, NOW(), 49, 11, 3, 30),
(37, NOW(), 120, 27, 5, 80),
(38, NOW(), 105, 22, 4, 72),
(39, NOW(), 165, 47, 13, 115),
(40, NOW(), 87, 17, 2, 60);


select * from usuarios