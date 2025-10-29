--
-- PostgreSQL database dump
--

-- Dumped from database version 14.18 (Homebrew)
-- Dumped by pg_dump version 14.18 (Homebrew)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: afiliaciones; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.afiliaciones (
    id integer NOT NULL,
    usuario_id integer NOT NULL,
    repartidor_id integer NOT NULL,
    fecha_afiliacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.afiliaciones OWNER TO bugakenyi;

--
-- Name: afiliaciones_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.afiliaciones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.afiliaciones_id_seq OWNER TO bugakenyi;

--
-- Name: afiliaciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.afiliaciones_id_seq OWNED BY public.afiliaciones.id;


--
-- Name: campañas_clientes; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public."campañas_clientes" (
    id integer NOT NULL,
    negocio_id integer,
    titulo text NOT NULL,
    mensaje text NOT NULL,
    fecha_envio timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public."campañas_clientes" OWNER TO bugakenyi;

--
-- Name: campañas_clientes_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public."campañas_clientes_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."campañas_clientes_id_seq" OWNER TO bugakenyi;

--
-- Name: campañas_clientes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public."campañas_clientes_id_seq" OWNED BY public."campañas_clientes".id;


--
-- Name: clientes_comerciales; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.clientes_comerciales (
    id integer NOT NULL,
    cliente_id integer,
    negocio_id integer,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.clientes_comerciales OWNER TO bugakenyi;

--
-- Name: clientes_comerciales_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.clientes_comerciales_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.clientes_comerciales_id_seq OWNER TO bugakenyi;

--
-- Name: clientes_comerciales_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.clientes_comerciales_id_seq OWNED BY public.clientes_comerciales.id;


--
-- Name: comentarios; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.comentarios (
    id integer NOT NULL,
    publicacionid integer NOT NULL,
    usuarioid integer NOT NULL,
    texto text NOT NULL,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.comentarios OWNER TO bugakenyi;

--
-- Name: comentarios_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.comentarios_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.comentarios_id_seq OWNER TO bugakenyi;

--
-- Name: comentarios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.comentarios_id_seq OWNED BY public.comentarios.id;


--
-- Name: conductores; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.conductores (
    id integer NOT NULL,
    usuario_id integer,
    transporte text NOT NULL,
    cobertura text[],
    activo boolean DEFAULT true,
    viajes_exitosos integer DEFAULT 0,
    viajes_cancelados integer DEFAULT 0,
    calificacion_promedio numeric(2,1) DEFAULT 0.0,
    creado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    disponibilidad text[],
    comentarios text
);


ALTER TABLE public.conductores OWNER TO bugakenyi;

--
-- Name: conductores_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.conductores_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.conductores_id_seq OWNER TO bugakenyi;

--
-- Name: conductores_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.conductores_id_seq OWNED BY public.conductores.id;


--
-- Name: conversaciones; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.conversaciones (
    id integer NOT NULL,
    emisor_id integer,
    receptor_id integer,
    estado character varying(20) DEFAULT 'activa'::character varying,
    fecha_inicio timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    fecha_fin timestamp without time zone
);


ALTER TABLE public.conversaciones OWNER TO bugakenyi;

--
-- Name: conversaciones_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.conversaciones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.conversaciones_id_seq OWNER TO bugakenyi;

--
-- Name: conversaciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.conversaciones_id_seq OWNED BY public.conversaciones.id;


--
-- Name: divisas; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.divisas (
    id integer NOT NULL,
    usuarioid integer NOT NULL,
    tipo text NOT NULL,
    moneda text NOT NULL,
    tasa real NOT NULL,
    cantidad real NOT NULL,
    municipio text,
    provincia text,
    fecha text DEFAULT CURRENT_TIMESTAMP,
    contacto text
);


ALTER TABLE public.divisas OWNER TO bugakenyi;

--
-- Name: divisas_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.divisas_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.divisas_id_seq OWNER TO bugakenyi;

--
-- Name: divisas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.divisas_id_seq OWNED BY public.divisas.id;


--
-- Name: empleados; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.empleados (
    id integer NOT NULL,
    negocio_id integer,
    nombre text NOT NULL,
    cargo text NOT NULL,
    fecha text NOT NULL,
    contacto text
);


ALTER TABLE public.empleados OWNER TO bugakenyi;

--
-- Name: empleados_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.empleados_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.empleados_id_seq OWNER TO bugakenyi;

--
-- Name: empleados_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.empleados_id_seq OWNED BY public.empleados.id;


--
-- Name: gestion_clientes; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.gestion_clientes (
    id integer NOT NULL,
    negocio_id integer,
    cliente_id integer,
    etiqueta text DEFAULT 'Normal'::text,
    notas text,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.gestion_clientes OWNER TO bugakenyi;

--
-- Name: gestion_clientes_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.gestion_clientes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.gestion_clientes_id_seq OWNER TO bugakenyi;

--
-- Name: gestion_clientes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.gestion_clientes_id_seq OWNED BY public.gestion_clientes.id;


--
-- Name: interacciones; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.interacciones (
    id integer NOT NULL,
    publicacionid integer NOT NULL,
    tipo text NOT NULL,
    usuarioid integer,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.interacciones OWNER TO bugakenyi;

--
-- Name: interacciones_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.interacciones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.interacciones_id_seq OWNER TO bugakenyi;

--
-- Name: interacciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.interacciones_id_seq OWNED BY public.interacciones.id;


--
-- Name: interacciones_inventario; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.interacciones_inventario (
    id integer NOT NULL,
    usuario_id integer,
    item_id integer,
    tipo character varying DEFAULT 'me_interesa'::character varying NOT NULL,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.interacciones_inventario OWNER TO bugakenyi;

--
-- Name: interacciones_inventario_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.interacciones_inventario_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.interacciones_inventario_id_seq OWNER TO bugakenyi;

--
-- Name: interacciones_inventario_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.interacciones_inventario_id_seq OWNED BY public.interacciones_inventario.id;


--
-- Name: intereses; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.intereses (
    id integer NOT NULL,
    usuario_id integer,
    item_id integer,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.intereses OWNER TO bugakenyi;

--
-- Name: intereses_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.intereses_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.intereses_id_seq OWNER TO bugakenyi;

--
-- Name: intereses_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.intereses_id_seq OWNED BY public.intereses.id;


--
-- Name: inventario; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.inventario (
    id integer NOT NULL,
    negocioid integer NOT NULL,
    nombre text NOT NULL,
    categoria text,
    cantidad integer DEFAULT 0,
    precio real NOT NULL,
    unidad text,
    descripcion text,
    creado_en text DEFAULT CURRENT_TIMESTAMP,
    imagen text
);


ALTER TABLE public.inventario OWNER TO bugakenyi;

--
-- Name: inventario_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.inventario_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.inventario_id_seq OWNER TO bugakenyi;

--
-- Name: inventario_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.inventario_id_seq OWNED BY public.inventario.id;


--
-- Name: items_publicacion; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.items_publicacion (
    id integer NOT NULL,
    publicacion_id integer,
    titulo text NOT NULL,
    descripcion text NOT NULL,
    precio text,
    imagen text
);


ALTER TABLE public.items_publicacion OWNER TO bugakenyi;

--
-- Name: items_publicacion_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.items_publicacion_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.items_publicacion_id_seq OWNER TO bugakenyi;

--
-- Name: items_publicacion_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.items_publicacion_id_seq OWNED BY public.items_publicacion.id;


--
-- Name: mensajes; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.mensajes (
    id bigint NOT NULL,
    emisor_id integer NOT NULL,
    receptor_id integer NOT NULL,
    contenido text,
    tipo_contenido character varying(20) DEFAULT 'texto'::character varying,
    url_archivo text,
    leido boolean DEFAULT false,
    eliminado_emisor boolean DEFAULT false,
    eliminado_receptor boolean DEFAULT false,
    creado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    conversacion_id integer,
    editado boolean DEFAULT false
);


ALTER TABLE public.mensajes OWNER TO bugakenyi;

--
-- Name: mensajes_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.mensajes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.mensajes_id_seq OWNER TO bugakenyi;

--
-- Name: mensajes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.mensajes_id_seq OWNED BY public.mensajes.id;


--
-- Name: movimientos; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.movimientos (
    id integer NOT NULL,
    negocioid integer NOT NULL,
    descripcion text NOT NULL,
    monto real NOT NULL,
    tipo text NOT NULL,
    fecha text DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT movimientos_tipo_check CHECK ((tipo = ANY (ARRAY['ingreso'::text, 'egreso'::text])))
);


ALTER TABLE public.movimientos OWNER TO bugakenyi;

--
-- Name: movimientos_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.movimientos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.movimientos_id_seq OWNER TO bugakenyi;

--
-- Name: movimientos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.movimientos_id_seq OWNED BY public.movimientos.id;


--
-- Name: notificaciones; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.notificaciones (
    id integer NOT NULL,
    usuario_id integer,
    tipo text NOT NULL,
    mensaje text NOT NULL,
    referencia_id integer,
    leido boolean DEFAULT false,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.notificaciones OWNER TO bugakenyi;

--
-- Name: notificaciones_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.notificaciones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.notificaciones_id_seq OWNER TO bugakenyi;

--
-- Name: notificaciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.notificaciones_id_seq OWNED BY public.notificaciones.id;


--
-- Name: ofertas_empleo; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.ofertas_empleo (
    id integer NOT NULL,
    negocio_id integer,
    titulo text NOT NULL,
    descripcion text NOT NULL,
    requisitos text,
    provincia text NOT NULL,
    municipio text NOT NULL,
    horario text,
    tipo_contrato text,
    salario text,
    contacto text,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.ofertas_empleo OWNER TO bugakenyi;

--
-- Name: ofertas_empleo_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.ofertas_empleo_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.ofertas_empleo_id_seq OWNER TO bugakenyi;

--
-- Name: ofertas_empleo_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.ofertas_empleo_id_seq OWNED BY public.ofertas_empleo.id;


--
-- Name: ordenes_domicilio; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.ordenes_domicilio (
    id integer NOT NULL,
    cliente_id integer,
    negocio_id integer,
    publicacion_id integer,
    items_publicacion_id integer[] NOT NULL,
    direccion_entrega text NOT NULL,
    tipo_entrega character varying(10),
    repartidor_id integer,
    precio_entrega numeric(10,2),
    estado character varying(20) DEFAULT 'pendiente'::character varying,
    creado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    actualizado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ordenes_domicilio_tipo_entrega_check CHECK (((tipo_entrega)::text = ANY ((ARRAY['propia'::character varying, 'externa'::character varying])::text[])))
);


ALTER TABLE public.ordenes_domicilio OWNER TO bugakenyi;

--
-- Name: ordenes_domicilio_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.ordenes_domicilio_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.ordenes_domicilio_id_seq OWNER TO bugakenyi;

--
-- Name: ordenes_domicilio_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.ordenes_domicilio_id_seq OWNED BY public.ordenes_domicilio.id;


--
-- Name: productos_pendientes; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.productos_pendientes (
    id integer NOT NULL,
    usuario_id integer,
    termino_busqueda text NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.productos_pendientes OWNER TO bugakenyi;

--
-- Name: productos_pendientes_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.productos_pendientes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.productos_pendientes_id_seq OWNER TO bugakenyi;

--
-- Name: productos_pendientes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.productos_pendientes_id_seq OWNED BY public.productos_pendientes.id;


--
-- Name: publicaciones; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.publicaciones (
    id integer NOT NULL,
    negocioid integer NOT NULL,
    fecha text NOT NULL,
    tipopublicacion text,
    es_promocion boolean DEFAULT false,
    es_anuncio boolean DEFAULT false
);


ALTER TABLE public.publicaciones OWNER TO bugakenyi;

--
-- Name: publicaciones_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.publicaciones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.publicaciones_id_seq OWNER TO bugakenyi;

--
-- Name: publicaciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.publicaciones_id_seq OWNED BY public.publicaciones.id;


--
-- Name: repartidores; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.repartidores (
    id integer NOT NULL,
    usuario_id integer,
    transporte text NOT NULL,
    cobertura text[],
    activo boolean DEFAULT true,
    entregas_exitosas integer DEFAULT 0,
    entregas_fallidas integer DEFAULT 0,
    calificacion_promedio numeric(2,1) DEFAULT 0.0,
    creado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    disponibilidad text[],
    comentarios text,
    actualizado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.repartidores OWNER TO bugakenyi;

--
-- Name: repartidores_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.repartidores_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.repartidores_id_seq OWNER TO bugakenyi;

--
-- Name: repartidores_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.repartidores_id_seq OWNED BY public.repartidores.id;


--
-- Name: seguimientos; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.seguimientos (
    id integer NOT NULL,
    seguidor_id integer,
    seguido_id integer,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.seguimientos OWNER TO bugakenyi;

--
-- Name: seguimientos_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.seguimientos_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.seguimientos_id_seq OWNER TO bugakenyi;

--
-- Name: seguimientos_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.seguimientos_id_seq OWNED BY public.seguimientos.id;


--
-- Name: solicitudes_empleo; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.solicitudes_empleo (
    id integer NOT NULL,
    oferta_id integer,
    usuario_id integer,
    mensaje text,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.solicitudes_empleo OWNER TO bugakenyi;

--
-- Name: solicitudes_empleo_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.solicitudes_empleo_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.solicitudes_empleo_id_seq OWNER TO bugakenyi;

--
-- Name: solicitudes_empleo_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.solicitudes_empleo_id_seq OWNED BY public.solicitudes_empleo.id;


--
-- Name: usuarios; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.usuarios (
    id integer NOT NULL,
    email text,
    "contraseña" text,
    tipo text,
    nombre text,
    telefono text,
    provincia text,
    municipio text,
    direccion text,
    nombrenegocio text,
    tiponegocio text,
    descripcion text,
    plan text,
    fecha_activacion date,
    fecha_expiracion date,
    mostrarperfil boolean DEFAULT true,
    recibir_notificaciones boolean DEFAULT true,
    permitir_mensajes boolean DEFAULT true,
    permitir_seguimiento boolean DEFAULT true,
    alertas_publicaciones boolean DEFAULT false,
    activar_geolocalizacion boolean DEFAULT true,
    mostrarhorario boolean DEFAULT false,
    modulo_empleados boolean DEFAULT false,
    visibilidad_empleo boolean DEFAULT true,
    recibir_solicitudes boolean DEFAULT true,
    limite_empleados integer DEFAULT 3,
    mostrarenresultados boolean DEFAULT true,
    mensajes_directos boolean DEFAULT true,
    seguimiento_usuarios boolean DEFAULT true,
    estado_cuenta text DEFAULT 'activa'::text,
    CONSTRAINT check_tipo_valores CHECK ((tipo = ANY (ARRAY['cuenta_basica'::text, 'cuenta_comercial'::text])))
);


ALTER TABLE public.usuarios OWNER TO bugakenyi;

--
-- Name: usuarios_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.usuarios_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.usuarios_id_seq OWNER TO bugakenyi;

--
-- Name: usuarios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.usuarios_id_seq OWNED BY public.usuarios.id;


--
-- Name: viajes_transporte; Type: TABLE; Schema: public; Owner: bugakenyi
--

CREATE TABLE public.viajes_transporte (
    id integer NOT NULL,
    cliente_id integer,
    conductor_id integer,
    origen text NOT NULL,
    destino text NOT NULL,
    precio_estimado numeric(10,2),
    estado character varying(20) DEFAULT 'pendiente'::character varying,
    creado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    actualizado_en timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.viajes_transporte OWNER TO bugakenyi;

--
-- Name: viajes_transporte_id_seq; Type: SEQUENCE; Schema: public; Owner: bugakenyi
--

CREATE SEQUENCE public.viajes_transporte_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.viajes_transporte_id_seq OWNER TO bugakenyi;

--
-- Name: viajes_transporte_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bugakenyi
--

ALTER SEQUENCE public.viajes_transporte_id_seq OWNED BY public.viajes_transporte.id;


--
-- Name: afiliaciones id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.afiliaciones ALTER COLUMN id SET DEFAULT nextval('public.afiliaciones_id_seq'::regclass);


--
-- Name: campañas_clientes id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public."campañas_clientes" ALTER COLUMN id SET DEFAULT nextval('public."campañas_clientes_id_seq"'::regclass);


--
-- Name: clientes_comerciales id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.clientes_comerciales ALTER COLUMN id SET DEFAULT nextval('public.clientes_comerciales_id_seq'::regclass);


--
-- Name: comentarios id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.comentarios ALTER COLUMN id SET DEFAULT nextval('public.comentarios_id_seq'::regclass);


--
-- Name: conductores id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.conductores ALTER COLUMN id SET DEFAULT nextval('public.conductores_id_seq'::regclass);


--
-- Name: conversaciones id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.conversaciones ALTER COLUMN id SET DEFAULT nextval('public.conversaciones_id_seq'::regclass);


--
-- Name: divisas id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.divisas ALTER COLUMN id SET DEFAULT nextval('public.divisas_id_seq'::regclass);


--
-- Name: empleados id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.empleados ALTER COLUMN id SET DEFAULT nextval('public.empleados_id_seq'::regclass);


--
-- Name: gestion_clientes id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.gestion_clientes ALTER COLUMN id SET DEFAULT nextval('public.gestion_clientes_id_seq'::regclass);


--
-- Name: interacciones id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.interacciones ALTER COLUMN id SET DEFAULT nextval('public.interacciones_id_seq'::regclass);


--
-- Name: interacciones_inventario id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.interacciones_inventario ALTER COLUMN id SET DEFAULT nextval('public.interacciones_inventario_id_seq'::regclass);


--
-- Name: intereses id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.intereses ALTER COLUMN id SET DEFAULT nextval('public.intereses_id_seq'::regclass);


--
-- Name: inventario id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.inventario ALTER COLUMN id SET DEFAULT nextval('public.inventario_id_seq'::regclass);


--
-- Name: items_publicacion id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.items_publicacion ALTER COLUMN id SET DEFAULT nextval('public.items_publicacion_id_seq'::regclass);


--
-- Name: mensajes id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.mensajes ALTER COLUMN id SET DEFAULT nextval('public.mensajes_id_seq'::regclass);


--
-- Name: movimientos id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.movimientos ALTER COLUMN id SET DEFAULT nextval('public.movimientos_id_seq'::regclass);


--
-- Name: notificaciones id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.notificaciones ALTER COLUMN id SET DEFAULT nextval('public.notificaciones_id_seq'::regclass);


--
-- Name: ofertas_empleo id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.ofertas_empleo ALTER COLUMN id SET DEFAULT nextval('public.ofertas_empleo_id_seq'::regclass);


--
-- Name: ordenes_domicilio id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.ordenes_domicilio ALTER COLUMN id SET DEFAULT nextval('public.ordenes_domicilio_id_seq'::regclass);


--
-- Name: productos_pendientes id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.productos_pendientes ALTER COLUMN id SET DEFAULT nextval('public.productos_pendientes_id_seq'::regclass);


--
-- Name: publicaciones id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.publicaciones ALTER COLUMN id SET DEFAULT nextval('public.publicaciones_id_seq'::regclass);


--
-- Name: repartidores id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.repartidores ALTER COLUMN id SET DEFAULT nextval('public.repartidores_id_seq'::regclass);


--
-- Name: seguimientos id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.seguimientos ALTER COLUMN id SET DEFAULT nextval('public.seguimientos_id_seq'::regclass);


--
-- Name: solicitudes_empleo id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.solicitudes_empleo ALTER COLUMN id SET DEFAULT nextval('public.solicitudes_empleo_id_seq'::regclass);


--
-- Name: usuarios id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.usuarios ALTER COLUMN id SET DEFAULT nextval('public.usuarios_id_seq'::regclass);


--
-- Name: viajes_transporte id; Type: DEFAULT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.viajes_transporte ALTER COLUMN id SET DEFAULT nextval('public.viajes_transporte_id_seq'::regclass);


--
-- Data for Name: afiliaciones; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.afiliaciones (id, usuario_id, repartidor_id, fecha_afiliacion) FROM stdin;
57	3	10	2025-06-22 17:24:57.779441
63	3	15	2025-06-23 13:46:54.084919
\.


--
-- Data for Name: campañas_clientes; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public."campañas_clientes" (id, negocio_id, titulo, mensaje, fecha_envio) FROM stdin;
\.


--
-- Data for Name: clientes_comerciales; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.clientes_comerciales (id, cliente_id, negocio_id, fecha) FROM stdin;
2	10	11	2025-05-30 16:52:37.928945
20	3	\N	2025-05-31 12:55:15.795819
45	3	11	2025-05-31 18:58:27.692085
48	11	3	2025-05-31 19:12:43.781834
51	8	\N	2025-06-02 21:19:22.656331
59	3	1	2025-06-06 14:49:26.216078
61	3	12	2025-06-08 20:07:01.234186
62	12	12	2025-06-09 11:43:10.316528
63	11	\N	2025-06-17 16:03:32.364729
64	1	\N	2025-06-20 15:49:48.677471
65	1	\N	2025-06-20 15:51:23.266842
66	3	\N	2025-06-25 12:49:03.419017
67	1	\N	2025-07-01 22:23:43.377451
68	3	\N	2025-07-05 21:19:24.525686
69	3	\N	2022-12-31 19:36:20.807074
\.


--
-- Data for Name: comentarios; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.comentarios (id, publicacionid, usuarioid, texto, fecha) FROM stdin;
1	36	1	estoy interesado	2025-05-05 22:17:18
2	36	1	direccion	2025-05-05 22:17:33
3	36	1	lo quiero!!	2025-05-28 16:37:19.308154
4	3	10	ok	2025-05-30 16:52:55.248841
5	59	3	me interesa	2025-06-17 17:07:53.762994
6	75	3	ok	2025-06-23 13:46:19.420091
7	93	12	ok	2025-07-06 08:47:59.584516
\.


--
-- Data for Name: conductores; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.conductores (id, usuario_id, transporte, cobertura, activo, viajes_exitosos, viajes_cancelados, calificacion_promedio, creado_en, disponibilidad, comentarios) FROM stdin;
1	3	carro	{STC}	t	0	0	0.0	2025-06-20 15:55:46.695544	{"8h- 5h"}	\N
2	3	moto	{SS}	t	0	0	0.0	2025-06-20 16:01:22.20306	{2h-3h}	No acepto menos de 100
\.


--
-- Data for Name: conversaciones; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.conversaciones (id, emisor_id, receptor_id, estado, fecha_inicio, fecha_fin) FROM stdin;
1	11	11	activa	2025-05-31 22:33:04.089801	\N
2	3	11	activa	2025-05-31 23:06:14.725159	\N
3	3	3	activa	2025-06-02 13:48:44.437859	\N
4	3	1	activa	2025-06-02 13:51:12.492197	\N
5	1	11	activa	2025-06-02 14:24:20.580085	\N
6	1	1	activa	2025-06-02 17:10:40.52768	\N
7	6	11	activa	2025-06-02 17:23:42.796771	\N
8	6	1	activa	2025-06-02 17:24:30.208338	\N
9	6	3	activa	2025-06-03 10:14:44.048273	\N
10	3	12	activa	2025-06-08 20:08:11.234991	\N
\.


--
-- Data for Name: divisas; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.divisas (id, usuarioid, tipo, moneda, tasa, cantidad, municipio, provincia, fecha, contacto) FROM stdin;
2	3	compra	USD	350	1000	Santiago	Santiago	2025-05-14 00:51:11	\N
3	1	venta	USD	450	344	Santiago	Santiago	2025-05-14 00:53:26	\N
4	1	venta	USD	300	200	havana	havana	2025-05-14 03:51:36	\N
5	3	venta	EUR	300	100	Santiago	Santiago	2025-05-14 16:33:25	\N
6	3	venta	US	300	800	Sa	Sa	2025-05-14 16:34:34	\N
7	3	venta	USD	400	400	s	s	2025-05-14 16:35:35	\N
\.


--
-- Data for Name: empleados; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.empleados (id, negocio_id, nombre, cargo, fecha, contacto) FROM stdin;
2	12	Cristian	Vendedor	2020-09-09	
\.


--
-- Data for Name: gestion_clientes; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.gestion_clientes (id, negocio_id, cliente_id, etiqueta, notas, fecha) FROM stdin;
\.


--
-- Data for Name: interacciones; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.interacciones (id, publicacionid, tipo, usuarioid, fecha) FROM stdin;
1	35	interes	1	2025-05-05 19:21:31
22	35	comentario	1	2025-05-05 19:32:44
24	36	interes	1	2025-05-05 19:42:39
26	36	comentario	1	2025-05-05 19:42:43
76	6	interes	1	2025-05-05 20:47:15
77	9	interes	4	2025-05-05 21:34:28
78	20	interes	4	2025-05-05 21:34:29
80	6	interes	4	2025-05-05 21:34:35
81	4	interes	4	2025-05-05 21:34:37
82	1	interes	4	2025-05-05 21:34:39
83	36	interes	4	2025-05-05 21:35:20
92	9	interes	1	2025-05-05 21:42:50
119	20	interes	2	2025-05-05 22:48:47
120	9	interes	2	2025-05-05 22:48:49
121	36	interes	2	2025-05-05 22:49:03
151	20	interes	1	2025-05-09 19:46:39
14	20	interes	10	2025-05-29 20:31:09.318571
15	36	interes	10	2025-05-29 20:31:12.133131
18	3	interes	10	2025-05-30 16:52:48.469022
21	7	interes	11	2025-06-01 13:20:01.201252
25	5	interes	11	2025-06-01 13:20:05.067066
27	10	interes	10	2025-06-01 19:18:11.559395
28	11	interes	8	2025-06-02 19:42:08.78889
29	12	interes	8	2025-06-02 19:45:03.552309
37	3	interes	1	2025-06-07 14:28:46.28064
38	13	interes	12	2025-06-08 20:02:44.941722
39	13	interes	3	2025-06-08 20:06:47.441811
42	59	interes	3	2025-06-17 17:07:42.463367
43	75	interes	\N	2025-06-23 13:34:06.819653
44	75	interes	\N	2025-06-23 13:34:12.056811
45	75	interes	\N	2025-06-23 13:34:22.177991
46	75	interes	\N	2025-06-23 13:34:23.942087
47	75	interes	\N	2025-06-23 13:34:24.37621
48	75	interes	\N	2025-06-23 13:34:24.609725
49	75	interes	\N	2025-06-23 13:34:25.528614
50	75	interes	\N	2025-06-23 13:34:25.893423
51	71	interes	\N	2025-06-23 13:34:28.149492
52	71	interes	\N	2025-06-23 13:34:39.046326
53	75	interes	\N	2025-06-23 13:34:45.484172
54	74	interes	\N	2025-06-23 13:35:21.043176
55	74	interes	\N	2025-06-23 13:35:22.45103
56	74	interes	\N	2025-06-23 13:35:22.684316
57	71	interes	\N	2025-06-23 13:35:41.940744
63	73	interes	3	2025-06-23 14:41:18.310204
65	69	interes	12	2025-06-23 14:52:34.322793
66	70	interes	12	2025-06-23 14:52:41.081514
68	93	interes	12	2025-07-06 08:47:48.375507
\.


--
-- Data for Name: interacciones_inventario; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.interacciones_inventario (id, usuario_id, item_id, tipo, fecha) FROM stdin;
29	3	13	me_interesa	2025-07-01 21:17:56.207508
31	3	10	me_interesa	2025-07-01 21:18:38.123919
32	3	9	me_interesa	2025-07-01 21:18:39.975522
35	12	15	me_interesa	2025-07-06 08:50:43.704965
36	12	14	me_interesa	2025-07-06 08:50:46.14929
\.


--
-- Data for Name: intereses; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.intereses (id, usuario_id, item_id, fecha) FROM stdin;
73	3	67	2025-07-01 21:17:41.85339
74	3	68	2025-07-01 21:17:42.99856
76	12	70	2025-07-06 08:45:01.450814
77	12	71	2025-07-06 08:45:04.193508
78	12	33	2023-01-01 07:02:20.484994
79	12	34	2023-01-01 07:02:21.668419
\.


--
-- Data for Name: inventario; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.inventario (id, negocioid, nombre, categoria, cantidad, precio, unidad, descripcion, creado_en, imagen) FROM stdin;
4	1	Camisas	Ropa y accesorios	0	255			2025-05-05 17:49:09	\N
1	11	Samsung	Telefono	100	20000		Samsung Galexy s21 ultrad	2025-06-03 12:47:01.345014-04	\N
2	12	VESTIDOS	ROPA	11	3500		DIFERENTES COLORES	2025-06-08 20:04:33.381662-04	\N
6	12	BLUSAS	ROPA	24	1500		TALLA XS	2025-06-08 20:05:37.428965-04	\N
3	1	Media	Ropa y accesorios	10	300		Pantalone levi	2025-05-05 17:48:22	\N
9	1	Inv2	R y A	10	19	Kg	BP	2025-06-18 19:31:09.866248-04	\N
10	1	Shorts	Ropa y accesorios	3	900		A buen precio	2025-06-18 19:59:22.85424-04	\N
11	1	Inv3	R y A	10	10	lb	Desc1	2025-06-18 20:05:21.965596-04	\N
14	3	Producto nuevo	C. Producto	28	45	kg	Desc. Producto	2025-06-24 19:20:55.179931-04	img-1750808282952-774743474.jpeg
15	3	Producto nuevo 3	C3	2	33		D5	2025-06-24 20:42:14.5505-04	img-1750812134536-277713012.jpg
16	12	Jab	C1	55	55		D1	2025-06-24 21:04:31.669944-04	img-1750813471222-410134132.jpeg
13	3	Colis	Ropa	3	4		D1	2025-06-24 18:53:43.072631-04	\N
\.


--
-- Data for Name: items_publicacion; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.items_publicacion (id, publicacion_id, titulo, descripcion, precio, imagen) FROM stdin;
1	37	IPAD PRO	en venta	499	\N
2	38	IPAD PRO	en venta	499	\N
3	38	maquina	Maquina de afeitar	12	\N
4	39	IPAD PRO	en venta	499	\N
5	40	IPAD PRO	en venta	499	\N
6	41	Arroz	Arroz barato	300	\N
7	42	Arroz	Arroz barato	300	\N
8	43	Producto1	D1	10	\N
9	44	Promo1	p1	333	\N
10	45	Promo2	2	22	\N
11	46	Promo3	Desc3	200	\N
12	47	Promo4	d4	6	\N
13	48	Promo5	d5	5	\N
14	49	Pub1	p1	2	\N
15	50	Promo6	p6	3	\N
16	51	P7	7	7	\N
17	52	P8	D8	8	\N
18	53	P9	D9	9	\N
19	54	P10	D10	10	\N
20	55	P11	D11	11	\N
21	56	P12 	D12	12	\N
22	57	P13	D13	13	\N
23	58	P14	D14	14	\N
24	59	P15	D15	15	\N
25	60	Item1	Desc Item1	10	\N
26	60	Item2	Desc Item2	20	\N
27	61	Pantalones	Pantalone levi	300	\N
28	62	Media	Pantalone levi	300	\N
29	63	Media	Pantalone levi	300	\N
30	64	Inv1	D1	392	\N
31	65	Media	Pantalone levi	300	\N
32	65	Inv1	D1	392	\N
33	66	Inv1	D1	392	\N
34	66	Inv2	BP	19	\N
35	67	Inv2	BP	19	\N
36	68	Media	Pantalone levi	300	\N
37	68	Shorts	A buen precio	900	\N
38	69	Inv2	BP	19	\N
39	69	Shorts	A buen precio	900	\N
40	70	Inv3	Desc1	10	\N
41	71	Inv3	Desc1	10	\N
42	72	Televisor	Televisor negro 36 pulgadas	200	\N
43	73	Mais	Barato	23	\N
44	74	Inv3	Desc1	10	\N
45	75	Nuevo evento	Fiesta estudiantil	\N	\N
46	76	I1	D1	4	\N
47	77	I1	D1	4	\N
48	78	Producto nuevo	Desc. Producto	45	\N
49	79	Pub1	Desc1	13	\N
50	79	Pub2	Desc2	15	\N
51	80	Pub4	D4	4	\N
59	88	Promofoto	Dfoto	\N	\N
60	89	pubfoto	Dfoto	\N	\N
62	91	Foto	Dfoto	\N	\N
64	93	img	img	\N	\N
67	96	Producto nuevo	Desc. Producto	45	\N
68	96	Producto nuevo 3	D5	33	\N
69	97	Zapatos	Zapatos caros	100	/uploads/publicaciones/pub-1751769998043-9867656.png
70	98	Cervezas	Cervezas unlaguer	210	/uploads/publicaciones/pub-1751776940985-493795072.jpg
71	98	Refrescos	Refrescos de cola, limonada y naranja	220	/uploads/publicaciones/pub-1751776940985-464860883.webp
72	98	Jugos	Jugos de fruta	260	\N
73	98	Malta	Maltas ricas	300	\N
74	99	Colis	D1	4	\N
75	100	Producto nuevo 3	D5	33	\N
76	100	Colis	D1	4	\N
\.


--
-- Data for Name: mensajes; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.mensajes (id, emisor_id, receptor_id, contenido, tipo_contenido, url_archivo, leido, eliminado_emisor, eliminado_receptor, creado_en, conversacion_id, editado) FROM stdin;
1	11	11	hey	texto	\N	t	f	f	2025-05-31 22:33:04.13342	1	f
3	11	11	ok	texto	\N	t	f	f	2025-06-01 14:55:25.582661	1	f
4	11	11	mandame el telefono	texto	\N	t	f	f	2025-06-01 14:58:26.584213	1	f
5	11	11	yo no quiero eso	texto	\N	t	f	f	2025-06-01 15:00:56.17509	1	f
23	11	11	ok	texto	\N	t	f	f	2025-06-02 17:10:59.662918	1	f
28	6	11	hey	texto	\N	t	f	f	2025-06-03 10:15:06.225073	7	f
29	6	11	nuevo a	texto	\N	t	f	f	2025-06-03 10:15:14.113887	7	f
25	6	11	hola	texto	\N	t	f	f	2025-06-02 17:23:42.799546	7	f
77	3	1	ok	texto	\N	t	f	f	2025-06-21 16:13:37.559197	4	f
78	3	1	ok	texto	\N	t	f	f	2025-06-21 16:13:38.491632	4	f
84	3	12	not	texto	\N	t	f	f	2025-06-21 16:17:41.704266	10	f
86	3	12	not	texto	\N	t	f	f	2025-06-21 16:17:44.319419	10	f
27	6	3	ok	texto	\N	t	f	f	2025-06-03 10:14:44.050432	9	f
36	1	11	ok	texto	\N	t	t	t	2025-06-03 20:38:29.400277	5	f
7	3	3	hola	texto	\N	t	f	f	2025-06-02 13:48:44.485165	3	f
11	3	3	hola	texto	\N	t	f	f	2025-06-02 14:16:11.441552	3	f
13	1	11	hola	texto	\N	t	t	t	2025-06-02 14:24:20.582489	5	f
15	1	11	hey	texto	\N	t	t	t	2025-06-02 14:51:37.301029	5	f
16	1	11	hey	texto	\N	t	t	t	2025-06-02 15:01:05.609516	5	f
19	1	11	ok	texto	\N	t	t	t	2025-06-02 16:56:40.477368	5	f
20	1	11	hey	texto	\N	t	t	t	2025-06-02 17:08:37.615089	5	f
2	3	11	hey	texto	\N	t	t	f	2025-05-31 23:06:14.727609	2	f
26	6	1	hey	texto	\N	t	f	t	2025-06-02 17:24:30.211239	8	f
39	11	1	estas	texto	\N	t	t	f	2025-06-03 22:22:01.326217	5	f
18	11	1	nuevo	texto	\N	t	t	t	2025-06-02 16:34:58.856936	5	f
14	11	1	como estas	texto	\N	t	t	t	2025-06-02 14:50:44.464429	5	f
17	11	1	tengo algo nuevo	texto	\N	t	t	t	2025-06-02 15:01:59.228644	5	f
24	1	11	h	texto	\N	t	t	t	2025-06-02 17:11:28.658141	5	f
32	1	11	se soluciono	texto	\N	t	t	t	2025-06-03 10:40:08.471422	5	f
6	3	11	hey	texto	\N	t	t	f	2025-06-01 15:09:53.811961	2	f
8	3	11	hey	texto	\N	t	t	f	2025-06-02 13:49:48.231291	2	f
12	3	11	nuevo	texto	\N	t	t	f	2025-06-02 14:22:32.85444	2	f
53	3	11	ok	texto	\N	t	f	f	2025-06-05 16:42:02.181281	2	f
54	3	11	esto esta bien	texto	\N	t	f	f	2025-06-05 16:42:12.641629	2	f
57	3	11	si	texto	\N	t	f	f	2025-06-05 16:52:57.477916	2	f
33	1	11	un nuevo mensaje	texto	\N	t	t	t	2025-06-03 11:29:26.039807	5	f
35	1	11	hey	texto	\N	t	t	t	2025-06-03 12:51:29.852762	5	f
38	11	1	ok ya entiendo	texto	\N	t	t	f	2025-06-03 22:16:58.279679	5	f
21	11	1	hey	texto	\N	t	t	t	2025-06-02 17:09:16.68426	5	f
22	1	1	ok	texto	\N	t	t	t	2025-06-02 17:10:40.530322	6	f
30	11	3	okk	texto	\N	t	f	t	2025-06-03 10:17:06.215121	2	f
34	11	3	hey	texto	\N	t	f	t	2025-06-03 12:08:55.133125	2	f
62	3	1	me gusta eso	texto	\N	t	f	f	2025-06-05 23:16:50.016966	4	f
55	3	1	nuevo mensaje	texto	\N	t	f	f	2025-06-05 16:42:50.319571	4	f
56	3	1	leido	texto	\N	t	f	f	2025-06-05 16:42:54.208705	4	f
50	3	1	ok 	texto	\N	t	f	f	2025-06-05 15:57:07.285559	4	f
51	3	1	me alegra	texto	\N	t	f	f	2025-06-05 15:57:11.293722	4	f
80	3	1	ok	texto	\N	t	f	f	2025-06-21 16:13:38.806544	4	f
74	1	6	ok	texto	\N	f	f	f	2025-06-07 11:35:16.712064	8	f
45	1	3	ok	texto	\N	t	f	f	2025-06-05 15:46:31.366972	4	f
46	1	3	estoy bien gracias	texto	\N	t	f	f	2025-06-05 15:46:55.267991	4	f
47	1	3	y tu	texto	\N	t	f	f	2025-06-05 15:48:38.826838	4	f
31	1	3	todo esta bien ahora que 	texto	\N	t	f	f	2025-06-03 10:39:32.461756	4	t
9	3	1	hey	texto	\N	t	f	f	2025-06-02 13:51:12.495003	4	f
10	3	1	ok	texto	\N	t	t	f	2025-06-02 14:15:31.523095	4	f
81	3	1	ok	texto	\N	t	f	f	2025-06-21 16:13:40.093069	4	f
41	3	1	ok	texto	\N	t	f	f	2025-06-05 15:05:47.550987	4	f
49	1	3	muy bien	texto	\N	t	f	f	2025-06-05 15:56:41.8894	4	f
65	1	3	mandar	texto	\N	t	t	f	2025-06-05 23:32:51.248691	4	f
69	1	3	oye	texto	\N	t	f	f	2025-06-06 14:25:15.92394	4	f
71	1	3	ok	texto	\N	t	f	f	2025-06-06 14:25:48.860585	4	f
73	1	3	esta bien	texto	\N	t	f	f	2025-06-06 14:50:25.889372	4	f
37	1	11	me	texto	\N	t	f	t	2025-06-03 22:14:39.216671	5	f
40	1	11	si	texto	\N	t	f	t	2025-06-03 22:22:33.169525	5	f
67	1	11	import { TrashIcon } from '@heroicons/react/24/outline'; import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'; import { ScrollArea } from '@/components/ui/ScrollArea'; import { toast } from 'sonner'; import { Loader2 } from 'lucide-react';  export default function ListaConversaciones({ conversaciones, seleccionada, onSeleccionar, setConversaciones }) {   const handleEliminarConversacion = async (otraPersonaId) => {     const confirmar = window.confirm('¿Estás seguro de que deseas eliminar esta conversación?');     if (!confirmar) return;      try {       const res = await fetch(`http://localhost:5000/api/mensajes/finalizar/${otraPersonaId}`, {         method: 'DELETE',         headers: {           Authorization: `Bearer ${localStorage.getItem('token')}`,         },       });        if (res.ok) {         toast.success('Conversación eliminada');         setConversaciones(prev => prev.filter((c) => c.otra_persona?.id !== otraPersonaId));         if (seleccionada?.otra_persona?.id === otraPersonaId) {           onSeleccionar(null);         }       } else {         toast.error('Error al eliminar conversación');       }     } catch (error) {       console.error('Error al eliminar conversación:', error);       toast.error('No se pudo eliminar');     }   };    return (     <div className="w-full h-full flex flex-col bg-white shadow-md border-r border-gray-200">       <div className="sticky top-0 z-20 bg-gradient-to-b from-white/70 to-white/40 backdrop-blur-md px-4 py-3 border-b border-violet-300 shadow-sm">         <h2 className="text-lg font-bold text-violet-700">Tus conversaciones</h2>       </div>       <ScrollArea className="h-[calc(100vh-4rem)]">         <div className="divide-y divide-gray-100">           {Array.isArray(conversaciones) && conversaciones.length === 0 ? (             <p className="text-gray-500 p-4 text-sm">Aún no tienes conversaciones.</p>           ) : (             conversaciones.filter(c => c?.otra_persona).map((conv) => {               const otra = conv.otra_persona;               const ultimo = conv.ultimo_mensaje || {};               const nombreMostrar = otra.nombrenegocio || otra.nombre || 'Usuario';                return (                 <div                   key={conv.id || otra.id}                   onClick={() => onSeleccionar(conv)}                   className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-all hover:bg-violet-100 ${seleccionada?.otra_persona?.id === otra.id ? 'bg-violet-200' : ''}`}                 >                   <Avatar>                     <AvatarImage src={otra.avatar || ''} />                     <AvatarFallback>{nombreMostrar.charAt(0)}</AvatarFallback>                   </Avatar>                   <div className="flex-1 min-w-0">                     <p className="font-semibold text-violet-800 truncate">{nombreMostrar}</p>                     {conv.no_leidos > 0 && (                       <span className="inline-block bg-violet-500 text-white text-xs font-semibold px-2 py-1 rounded-full">                         {conv.no_leidos} nuevo{conv.no_leidos > 1 ? 's' : ''}                       </span>                     )}                     <p className="text-sm text-gray-500 truncate">{ultimo.contenido || 'Sin mensajes aún'}</p>                   </div>                   <div className="flex flex-col items-end gap-1">                     {ultimo?.creado_en && (                       <span className="text-xs text-gray-400 whitespace-nowrap">                         {new Date(ultimo.creado_en).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}                       </span>                     )}                     <TrashIcon                       title="Eliminar conversación"                       onClick={(e) => {                         e.stopPropagation();                         handleEliminarConversacion(otra.id);                       }}                       className="w-4 h-4 text-red-500 hover:text-red-600 cursor-pointer"                     />                   </div>                 </div>               );             })           )}         </div>       </ScrollArea>     </div>   ); }	texto	\N	t	f	t	2025-06-06 09:32:53.821339	5	f
44	1	11	no	texto	\N	t	f	t	2025-06-05 15:36:49.24257	5	f
88	3	6	hola	texto	\N	f	f	f	2025-06-23 13:10:42.664184	9	f
82	3	12	not	texto	\N	t	f	f	2025-06-21 16:17:40.652627	10	f
83	3	12	not	texto	\N	t	f	f	2025-06-21 16:17:41.503937	10	f
85	3	12	not	texto	\N	t	f	f	2025-06-21 16:17:43.918443	10	f
75	3	12	oye	texto	\N	t	t	f	2025-06-08 20:08:11.238716	10	f
90	3	11	ol	texto	\N	f	f	f	2025-07-07 11:40:19.473598	2	f
66	1	3	import { TrashIcon } from '@heroicons/react/24/outline'; import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'; import { ScrollArea } from '@/components/ui/ScrollArea'; import { toast } from 'sonner'; import { Loader2 } from 'lucide-react';  export default function ListaConversaciones({ conversaciones, seleccionada, onSeleccionar, setConversaciones }) {   const handleEliminarConversacion = async (otraPersonaId) => {     const confirmar = window.confirm('¿Estás seguro de que deseas eliminar esta conversación?');     if (!confirmar) return;      try {       const res = await fetch(`http://localhost:5000/api/mensajes/finalizar/${otraPersonaId}`, {         method: 'DELETE',         headers: {           Authorization: `Bearer ${localStorage.getItem('token')}`,         },       });        if (res.ok) {         toast.success('Conversación eliminada');         setConversaciones(prev => prev.filter((c) => c.otra_persona?.id !== otraPersonaId));         if (seleccionada?.otra_persona?.id === otraPersonaId) {           onSeleccionar(null);         }       } else {         toast.error('Error al eliminar conversación');       }     } catch (error) {       console.error('Error al eliminar conversación:', error);       toast.error('No se pudo eliminar');     }   };    return (     <div className="w-full h-full flex flex-col bg-white shadow-md border-r border-gray-200">       <div className="sticky top-0 z-20 bg-gradient-to-b from-white/70 to-white/40 backdrop-blur-md px-4 py-3 border-b border-violet-300 shadow-sm">         <h2 className="text-lg font-bold text-violet-700">Tus conversaciones</h2>       </div>       <ScrollArea className="h-[calc(100vh-4rem)]">         <div className="divide-y divide-gray-100">           {Array.isArray(conversaciones) && conversaciones.length === 0 ? (             <p className="text-gray-500 p-4 text-sm">Aún no tienes conversaciones.</p>           ) : (             conversaciones.filter(c => c?.otra_persona).map((conv) => {               const otra = conv.otra_persona;               const ultimo = conv.ultimo_mensaje || {};               const nombreMostrar = otra.nombrenegocio || otra.nombre || 'Usuario';                return (                 <div                   key={conv.id || otra.id}                   onClick={() => onSeleccionar(conv)}                   className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-all hover:bg-violet-100 ${seleccionada?.otra_persona?.id === otra.id ? 'bg-violet-200' : ''}`}                 >                   <Avatar>                     <AvatarImage src={otra.avatar || ''} />                     <AvatarFallback>{nombreMostrar.charAt(0)}</AvatarFallback>                   </Avatar>                   <div className="flex-1 min-w-0">                     <p className="font-semibold text-violet-800 truncate">{nombreMostrar}</p>                     {conv.no_leidos > 0 && (                       <span className="inline-block bg-violet-500 text-white text-xs font-semibold px-2 py-1 rounded-full">                         {conv.no_leidos} nuevo{conv.no_leidos > 1 ? 's' : ''}                       </span>                     )}                     <p className="text-sm text-gray-500 truncate">{ultimo.contenido || 'Sin mensajes aún'}</p>                   </div>                   <div className="flex flex-col items-end gap-1">                     {ultimo?.creado_en && (                       <span className="text-xs text-gray-400 whitespace-nowrap">                         {new Date(ultimo.creado_en).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}                       </span>                     )}                     <TrashIcon                       title="Eliminar conversación"                       onClick={(e) => {                         e.stopPropagation();                         handleEliminarConversacion(otra.id);                       }}                       className="w-4 h-4 text-red-500 hover:text-red-600 cursor-pointer"                     />                   </div>                 </div>               );             })           )}         </div>       </ScrollArea>     </div>   ); }	texto	\N	t	f	f	2025-06-06 09:32:34.513819	4	f
52	1	3	correcto	texto	\N	t	f	f	2025-06-05 16:06:25.409912	4	f
58	1	3	u	texto	\N	t	f	f	2025-06-05 22:31:31.248768	4	f
60	1	3	todavia	texto	\N	t	f	f	2025-06-05 22:33:56.536337	4	f
63	1	3	siii	texto	\N	t	f	f	2025-06-05 23:17:06.809558	4	f
76	12	3	todo bien?	texto	\N	t	f	t	2025-06-08 20:08:57.038175	10	f
89	12	3	ok	texto	\N	t	f	f	2025-07-06 08:44:06.511414	10	f
59	3	1	recibido	texto	\N	t	f	f	2025-06-05 22:32:12.303079	4	f
42	3	1	nowhwre	texto	\N	t	f	f	2025-06-05 15:10:15.951734	4	f
79	3	1	ok	texto	\N	t	f	f	2025-06-21 16:13:38.657546	4	f
87	3	1	Ahora sii	texto	\N	t	f	f	2025-06-21 16:20:28.644679	4	f
70	3	1	o	texto	\N	t	f	f	2025-06-06 14:25:37.583099	4	f
43	3	1	hey como estas	texto	\N	t	f	f	2025-06-05 15:31:01.555877	4	t
48	3	1	todo super	texto	\N	t	f	f	2025-06-05 15:49:09.397501	4	f
61	3	1	ahora si	texto	\N	t	f	f	2025-06-05 22:34:26.208238	4	f
64	3	1	burbuja	texto	\N	t	f	f	2025-06-05 23:18:03.681737	4	f
68	3	1	hey	texto	\N	t	f	f	2025-06-06 14:24:52.377035	4	f
72	3	1	ahora si	texto	\N	t	f	f	2025-06-06 14:26:10.715482	4	f
\.


--
-- Data for Name: movimientos; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.movimientos (id, negocioid, descripcion, monto, tipo, fecha) FROM stdin;
3	1	5 shorts	10	egreso	2025-05-12 07:05:42
4	1	shorts	59	ingreso	2025-05-12 07:05:57
1	3	cerveza	80	ingreso	2025-07-07 11:49:02.027553-04
2	3	transporte\n	60	egreso	2025-07-07 11:49:29.341014-04
\.


--
-- Data for Name: notificaciones; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.notificaciones (id, usuario_id, tipo, mensaje, referencia_id, leido, fecha) FROM stdin;
21	8	coincidencia_producto	¡Publicaron algo relacionado con "telefono"!	12	t	2025-06-02 17:50:00.85408
22	\N	seguimiento	¡Gary brod comenzó a seguirte!	\N	f	2025-06-02 21:19:21.344516
23	\N	cliente	¡Gary brod se ha declarado cliente habitual de tu negocio!	\N	f	2025-06-02 21:19:22.660154
46	\N	seguimiento	¡Corine Machado Alcolea comenzó a seguirte!	\N	f	2025-06-16 18:23:41.198364
8	11	seguimiento	¡undefined comenzó a seguirte!	\N	t	2025-05-31 18:58:27.047786
9	11	cliente	¡undefined se ha declarado cliente habitual de tu negocio!	\N	t	2025-05-31 18:58:27.694407
42	12	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-08 20:06:58.697423
43	12	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-08 20:07:01.23756
19	11	cliente	¡Corine Machado Alcolea se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-02 17:12:23.989118
17	1	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-01 15:33:27.823452
18	1	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-01 15:33:28.603175
26	1	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-06 14:32:34.979633
27	1	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-06 14:32:35.734805
20	11	seguimiento	¡Corine Machado Alcolea comenzó a seguirte!	\N	t	2025-06-02 17:12:24.492517
28	1	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-06 14:32:54.037661
29	1	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-06 14:32:54.655354
30	1	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-06 14:33:16.044205
31	1	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-06 14:33:27.090601
25	6	seguimiento	¡Corine Machado Alcolea comenzó a seguirte!	\N	t	2025-06-03 11:28:36.497007
24	11	seguimiento	¡Corine Machado Alcolea comenzó a seguirte!	\N	t	2025-06-03 11:23:44.191752
16	3	coincidencia_producto	¡Publicaron algo relacionado con "Saldo"!	10	t	2025-05-31 20:08:20.989494
1	3	seguimiento	¡undefined comenzó a seguirte!	\N	t	2025-05-31 18:38:37.238574
2	3	cliente	¡undefined se ha declarado cliente habitual de tu negocio!	\N	t	2025-05-31 18:38:42.374308
3	3	cliente	¡undefined se ha declarado cliente habitual de tu negocio!	\N	t	2025-05-31 18:47:47.983849
53	\N	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	f	2025-06-25 12:42:48.576983
4	3	seguimiento	¡undefined comenzó a seguirte!	\N	t	2025-05-31 18:47:49.505847
5	3	seguimiento	¡undefined comenzó a seguirte!	\N	t	2025-05-31 18:52:03.965146
6	3	seguimiento	¡undefined comenzó a seguirte!	\N	t	2025-05-31 18:54:02.680542
7	3	cliente	¡undefined se ha declarado cliente habitual de tu negocio!	\N	t	2025-05-31 18:54:03.31793
10	3	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-05-31 19:11:47.113885
47	\N	cliente	¡Nord se ha declarado cliente habitual de tu negocio!	\N	f	2025-06-17 16:03:32.409598
32	1	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-06 14:34:03.185234
33	1	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-06 14:34:17.413025
34	1	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-06 14:34:21.120789
35	1	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-06 14:43:55.168542
36	1	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-06 14:43:55.827901
39	1	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-06 14:49:24.979151
40	1	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-06 14:49:26.219158
49	1	seguimiento	¡Corine Machado Alcolea comenzó a seguirte!	\N	t	2025-06-20 15:49:45.808798
52	1	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-21 16:21:24.151028
55	\N	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	f	2025-06-25 12:49:03.422879
50	\N	cliente	¡Corine Machado Alcolea se ha declarado cliente habitual de tu negocio!	\N	f	2025-06-20 15:49:48.680784
51	\N	cliente	¡Corine Machado Alcolea se ha declarado cliente habitual de tu negocio!	\N	f	2025-06-20 15:51:23.269671
44	12	cliente	¡MELANI VALENTIN se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-09 11:43:10.324621
45	12	seguimiento	¡MELANI VALENTIN comenzó a seguirte!	\N	t	2025-06-09 11:43:12.863556
48	11	seguimiento	¡Nord comenzó a seguirte!	\N	t	2025-06-17 16:03:34.407847
56	3	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-25 14:40:32.952591
54	3	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-25 12:49:02.259974
11	3	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	t	2025-05-31 19:11:48.241232
12	3	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-05-31 19:12:29.339739
13	3	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	t	2025-05-31 19:12:30.460592
14	3	seguimiento	¡Nord comenzó a seguirte!	\N	t	2025-05-31 19:12:42.225884
15	3	cliente	¡Nord se ha declarado cliente habitual de tu negocio!	\N	t	2025-05-31 19:12:43.784362
37	3	cliente	¡Corine Machado Alcolea se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-06 14:44:31.130951
38	3	seguimiento	¡Corine Machado Alcolea comenzó a seguirte!	\N	t	2025-06-06 14:44:33.243564
41	3	cliente	¡Corine Machado Alcolea se ha declarado cliente habitual de tu negocio!	\N	t	2025-06-06 14:49:52.707028
58	\N	cliente	¡Corine Machado Alcolea se ha declarado cliente habitual de tu negocio!	\N	f	2025-07-01 22:23:43.421345
60	\N	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	f	2025-07-05 21:19:24.531244
63	\N	cliente	¡Rovaldy Michel se ha declarado cliente habitual de tu negocio!	\N	f	2022-12-31 19:36:20.812698
57	3	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-06-25 14:40:58.739308
59	3	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2025-07-05 21:18:54.326092
61	3	seguimiento	¡MELANI VALENTIN comenzó a seguirte!	\N	t	2025-07-06 08:52:57.251264
62	3	seguimiento	¡MELANI VALENTIN comenzó a seguirte!	\N	t	2023-01-01 07:08:40.522177
64	3	seguimiento	¡Rovaldy Michel comenzó a seguirte!	\N	t	2022-12-31 19:36:24.398372
\.


--
-- Data for Name: ofertas_empleo; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.ofertas_empleo (id, negocio_id, titulo, descripcion, requisitos, provincia, municipio, horario, tipo_contrato, salario, contacto, fecha) FROM stdin;
4	3	Bailarina	Experto en Casino		STG	STG	9-3				2025-05-29 20:42:59.557869
5	3	Analista	Seras analista	Bachillerato	STG	STG	5-7	Basico	4000	58903232	2025-06-23 13:10:19.648231
\.


--
-- Data for Name: ordenes_domicilio; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.ordenes_domicilio (id, cliente_id, negocio_id, publicacion_id, items_publicacion_id, direccion_entrega, tipo_entrega, repartidor_id, precio_entrega, estado, creado_en, actualizado_en) FROM stdin;
\.


--
-- Data for Name: productos_pendientes; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.productos_pendientes (id, usuario_id, termino_busqueda, fecha_creacion) FROM stdin;
1	3	Saldo	2025-05-31 20:07:23.640338
2	8	telefono	2025-06-02 17:49:08.864428
\.


--
-- Data for Name: publicaciones; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.publicaciones (id, negocioid, fecha, tipopublicacion, es_promocion, es_anuncio) FROM stdin;
1	6	2025-04-20 19:09:29	\N	f	f
4	4	2025-04-20 22:58:02	\N	f	f
6	4	2025-05-04 22:50:25	vendo	f	f
20	1	2025-05-05 18:45:27	busco	f	f
36	1	2025-05-05 19:42:17	vendo	f	f
97	3	2025-07-05 22:46:38.063447-04	vendo	f	f
2	3	2025-05-28 16:05:43.057848-04	vendo	f	f
3	11	2025-05-30 16:51:05.141969-04	vendo	f	f
5	3	2025-05-31 18:36:51.448894-04	busco	f	f
7	11	2025-05-31 19:30:52.801683-04	vendo	f	f
8	11	2025-05-31 19:31:08.702024-04	vendo	f	f
10	11	2025-05-31 20:08:20.984782-04	vendo	f	f
11	6	2025-06-02 17:25:45.468282-04	vendo	f	f
12	6	2025-06-02 17:50:00.849909-04	vendo	f	f
13	12	2025-06-08 20:02:27.822816-04	vendo	f	f
9	1	2025-06-11 20:59:30.594671-04	vendo	f	f
18	1	2025-06-16 17:43:30.933391-04	vendo	f	f
19	1	2025-06-16 17:46:47.522088-04	vendo	f	f
37	1	2025-06-16 18:00:36.186231-04	vendo	f	f
38	1	2025-06-16 18:08:21.383952-04	vendo	f	f
39	1	2025-06-16 18:11:20.615994-04	vendo	f	f
40	1	2025-06-16 18:13:11.73289-04	busco	f	f
41	1	2025-06-16 18:21:26.707018-04	busco	f	f
42	1	2025-06-16 18:21:37.400664-04	busco	f	f
43	1	2025-06-16 18:25:45.036489-04	vendo	f	f
44	1	2025-06-16 18:51:51.870354-04	busco	t	f
45	1	2025-06-16 19:00:09.193232-04	vendo	f	f
46	11	2025-06-17 13:24:25.847918-04	vendo	t	f
47	11	2025-06-17 13:35:06.155491-04	vendo	t	f
48	11	2025-06-17 13:38:57.279265-04	vendo	t	f
49	11	2025-06-17 13:43:30.989629-04	vendo	f	f
50	11	2025-06-17 13:59:37.276784-04	vendo	t	f
51	11	2025-06-17 14:00:57.655941-04	vendo	t	f
52	11	2025-06-17 14:04:03.493476-04	vendo	f	f
53	11	2025-06-17 14:05:19.915099-04	vendo	f	f
54	11	2025-06-17 14:09:12.138428-04	vendo	f	f
55	11	2025-06-17 14:09:35.607647-04	vendo	t	f
56	11	2025-06-17 14:17:21.033589-04	vendo	t	f
57	11	2025-06-17 14:20:44.282604-04	vendo	t	f
58	11	2025-06-17 14:30:39.423988-04	vendo	t	f
59	11	2025-06-17 14:30:59.561759-04	vendo	f	f
60	3	2025-06-17 17:17:56.218799-04	vendo	t	f
61	1	2025-06-18 19:17:15.971369-04	vendo	t	f
62	1	2025-06-18 19:20:55.642157-04	vendo	f	f
63	1	2025-06-18 19:21:03.956326-04	vendo	f	f
64	1	2025-06-18 19:21:07.935283-04	vendo	f	f
65	1	2025-06-18 19:29:11.291149-04	vendo	f	f
66	1	2025-06-18 19:31:20.314052-04	vendo	t	f
67	1	2025-06-18 19:46:08.647065-04	vendo	f	f
68	1	2025-06-18 19:59:31.461879-04	vendo	f	f
69	1	2025-06-18 19:59:38.766006-04	vendo	t	f
70	1	2025-06-18 20:06:18.384888-04	vendo	f	f
71	1	2025-06-20 15:47:02.583822-04	vendo	t	f
72	1	2025-06-20 15:52:17.912384-04	vendo	f	f
73	3	2025-06-21 14:03:29.071952-04	vendo	f	f
74	1	2025-06-21 20:53:54.092614-04	vendo	f	f
75	3	2025-06-23 13:11:14.228332-04	vendo	f	f
76	3	2025-06-24 18:54:05.907344-04	vendo	f	f
77	3	2025-06-24 19:11:58.706635-04	vendo	t	f
78	3	2025-06-24 19:22:06.1477-04	vendo	f	f
79	3	2025-06-24 19:44:16.907978-04	busco	t	f
80	3	2025-06-24 19:56:17.715553-04	vendo	t	f
88	3	2025-06-24 21:48:19.438451-04	vendo	t	f
89	3	2025-06-24 21:49:00.423863-04	vendo	f	f
91	3	2025-06-24 21:50:11.407739-04	vendo	f	f
93	3	2025-06-24 21:53:45.980431-04	vendo	f	f
96	3	2025-06-25 10:48:32.168995-04	vendo	f	f
98	3	2025-07-06 00:42:20.995307-04	vendo	f	f
99	3	2025-07-07 11:41:27.281099-04	vendo	f	f
100	3	2022-12-31 19:34:30.011525-05	vendo	t	f
\.


--
-- Data for Name: repartidores; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.repartidores (id, usuario_id, transporte, cobertura, activo, entregas_exitosas, entregas_fallidas, calificacion_promedio, creado_en, disponibilidad, comentarios, actualizado_en) FROM stdin;
2	\N	moto	\N	t	0	0	0.0	2025-06-20 15:14:45.686562	\N	\N	2025-06-21 08:48:29.511993
3	\N	bicicleta	{STG}	t	0	0	0.0	2025-06-20 15:57:01.944145	{5h-9h}	\N	2025-06-21 08:48:29.511993
4	\N	carro	{STG}	t	0	0	0.0	2025-06-20 15:58:31.828918	{"9h a 10h"}	\N	2025-06-21 08:48:29.511993
5	\N	mototaxi	{STG}	t	0	0	0.0	2025-06-20 16:08:19.471395	{"6h -10h"}	No acepto menos de 1000\n	2025-06-21 08:48:29.511993
6	\N	moto	{STG}	t	0	0	0.0	2025-06-20 17:14:46.636907	{8h-5h}	DESPUES DE LAS 10	2025-06-21 08:48:29.511993
11	\N	bicicleta	{STG}	t	0	0	0.0	2025-06-21 17:08:11.873877	{7-7}		2025-06-21 17:08:11.873877
12	\N	bicicleta	{STG}	t	0	0	0.0	2025-06-21 17:09:03.397397	{7-7}		2025-06-21 17:09:03.397397
10	1	moto	{"Santiago de Cuba"}	t	0	0	0.0	2025-06-21 16:37:23.333459	{5h-10h}	Entrego después de las 10	2025-06-21 16:37:23.333459
7	1	camioneta	{STG}	t	0	0	0.0	2025-06-20 18:23:31.603986	{6-7}	Entrega rapida	2025-06-21 08:48:29.511993
13	12	carro	{STG}	t	0	0	0.0	2025-06-22 14:01:05.214769	{8h-5h}		2025-06-22 14:01:05.214769
14	6	moto	{STG}	t	0	0	0.0	2025-06-22 14:08:47.677814	{6-7}		2025-06-22 14:08:47.677814
15	4	carro	{STG}	t	0	0	0.0	2025-06-22 16:26:29.705374	{6-7}		2025-06-22 16:26:29.705374
8	3	mototaxi	{HBA}	t	0	0	0.0	2025-06-20 18:25:31.921682	{5h-10h}		2025-06-21 08:48:29.511993
9	3	moto	{STG}	t	0	0	0.0	2025-06-21 10:22:51.130159	{7-9}		2025-06-21 10:22:51.130159
\.


--
-- Data for Name: seguimientos; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.seguimientos (id, seguidor_id, seguido_id, fecha) FROM stdin;
1	2	3	2025-05-30 15:41:22.217322
3	10	11	2025-05-30 16:52:36.503074
21	3	\N	2025-05-31 12:55:16.878711
48	11	3	2025-05-31 19:12:42.223118
51	8	\N	2025-06-02 21:19:21.340764
52	1	11	2025-06-03 11:23:44.18833
61	3	12	2025-06-08 20:06:58.692686
62	12	12	2025-06-09 11:43:12.858847
63	1	\N	2025-06-16 18:23:41.192601
66	3	1	2025-06-21 16:21:24.147998
67	3	\N	2025-06-25 12:42:48.530159
73	12	3	2023-01-01 07:08:40.517711
\.


--
-- Data for Name: solicitudes_empleo; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.solicitudes_empleo (id, oferta_id, usuario_id, mensaje, fecha) FROM stdin;
6	\N	3		2025-05-29 20:55:49.846189
7	4	10		2025-06-01 19:19:54.479601
8	4	3		2025-06-06 14:20:31.574184
9	4	11		2025-06-17 16:03:43.840645
10	5	3		2025-07-07 11:39:19.635763
\.


--
-- Data for Name: usuarios; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.usuarios (id, email, "contraseña", tipo, nombre, telefono, provincia, municipio, direccion, nombrenegocio, tiponegocio, descripcion, plan, fecha_activacion, fecha_expiracion, mostrarperfil, recibir_notificaciones, permitir_mensajes, permitir_seguimiento, alertas_publicaciones, activar_geolocalizacion, mostrarhorario, modulo_empleados, visibilidad_empleo, recibir_solicitudes, limite_empleados, mostrarenresultados, mensajes_directos, seguimiento_usuarios, estado_cuenta) FROM stdin;
2	michel@email.com	$2b$10$4KQz1P//yvyRBdoSKu.joOhjw2wrsQEINXaLgbw/j6x7AZkhLVrVS	cuenta_comercial	Raya Michel Luis	56773232	Santiago de Cuba	Segundo Frente	San Juan no. 44 entre Alberto y Giron	El bailarin	Educación &#x2F; Clases particulares	Aprende a bailar!	premium	\N	\N	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
4	elon@gmail.com	$2b$10$nIww1oSAP7vgbmifaobt7e.VRrVy0ngVALEZdUUF35FLoEPq3WyYK	cuenta_comercial	Elon Musk	58962908	Santiago de Cuba	Santiago de Cuba	Espacio	Starlink	Otro	Conéctate por mas alejado que estés!	premium	\N	\N	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
7	rovaldy@email.com	$2b$10$7nWxrabUhUAm7v2.IDSb0ecC5ZPzO6Mnu5E2y2gbyhGTa4J1TA1i6	cuenta_comercial	Rovaldy Michel	58962908	Santiago de Cuba	Santiago de Cuba	Pastorita e&#x2F; 4ta y sexta	SpaceX	Otro	Exploramos el inexplorable!!	premium	\N	\N	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
3	michelmejor98@gmail.com	$2b$10$PKaV28MBoxiEHU5Dy15EVusthMHDKR6IrXpkdIx/lZox/iOKQXTaW	cuenta_comercial	Rovaldy Michel	58962908	Santiago de Cuba	Santiago de Cuba	Facultad #1 de medicina, entre E y I	Mercado		Encuentra productos, servicios y negocios cerca de ti. Mas y mas!!!	premium	\N	\N	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
1	corine@email.com	$2b$10$8z7tP8U8RxAVN/VY2IEGHOot6nNRT/Y25ta7Eo7wDsaJGKTjVZkwK	cuenta_comercial	Corine Machado Alcolea	56174520	Santiago de Cuba	Santiago de Cuba	Avenida Céspedes entre E y I no.263	Corine Boutique	Ropa y accesorios	Hazte chulo con nosotros ! Ropas para todas las edades y estilos!	trial	\N	\N	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
8	gary@email.com	$2b$10$W5HfAEN15QZDwRaxqbG5eerojD8J1CzAZ4Rubidv3efYs9LFtkJXO	cuenta_comercial	Gary brod	56565656	Santiago de Cuba	Santiago de Cuba	pastorita no.28	\N	\N	Compra alimentos	premium	\N	\N	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
12	valentinmelanipadron@gmail.com	$2b$10$Vm.gWu8cHCXccKVrG6zKzu.LnjeAQwZGd8BQNDEsxU1ALAmiu2UC6	cuenta_comercial	MELANI VALENTIN		Santiago de Cuba	Santiago de Cuba	Pastorita, calle 6 entre 25 y 27	MEL SHOP	Ropa y accesorios	Compra al mejor precio!!! Variedad y calidad.	trial	2025-06-08	2025-06-15	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
10	moreno@email.com	$2b$10$Kz3Jut.xTkBG3UW0ppNNTeg8HOgLk57FXudlYeK0Q.tiRrPZEnnje	cuenta_basica	El moreno	56575859	Santiago de Cuba	Santiago de Cuba	Chicharrones no.34				free	2025-05-29	\N	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
11	nordalexis@email.com	$2b$10$XFS1cjvBsycdgjMiOZUXzuLiibhZhN185uCZD9j27jb9naM7zGyNW	cuenta_comercial	Nord		Santiago de Cuba	Santiago de Cuba	calixto no.3	NordCom	Otro	Comunica	trial	2025-05-29	2025-06-05	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
5	xavier@gmail.com	$2b$10$ZJLQPcUOPH2SQziEZt9OIu8bjduu/JzNvVs0hjVJfK4nhiFww/NWm	cuenta_basica	Xavier Masherano	58962908	Santiago de Cuba	Palma Soriano	Calle Cuba no. 208	Starlink	Otro	Conéctate por mas alejado que estés!	gratis	\N	\N	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
6	mac@email.com	$2b$10$Lkk8HpiOXsnlH7phMjpL1uvac5RqATBLKTbqquqMFpsOZmlAK9M9m	cuenta_basica	McGregor	50989898	Santiago de Cuba	Santiago de Cuba	calle c				gratis	\N	\N	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
9	gar@email.com	$2b$10$FKDPZL0lmW.9eL.CDRlLhOakn1zZaJdFuu7gYRUYaf9B2sOkGQfhS	cuenta_basica	Gary brod	56565656	Santiago de Cuba	Santiago de Cuba	pastorita no.28	\N	\N	Compra alimentos	gratis	\N	\N	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
13	cleivings@gmail.com	$2b$10$kuw21n0hTIwYmN0svm7w5uP7qNyW0kLecN/lc3E3phoODJld99WCO	cuenta_basica	Cleivings michel		Santiago de Cuba	Santiago de Cuba	Pastorita, calle 6 entre 25 y 27				free	2022-12-31	\N	t	t	t	t	f	t	f	f	t	t	3	t	t	t	activa
\.


--
-- Data for Name: viajes_transporte; Type: TABLE DATA; Schema: public; Owner: bugakenyi
--

COPY public.viajes_transporte (id, cliente_id, conductor_id, origen, destino, precio_estimado, estado, creado_en, actualizado_en) FROM stdin;
\.


--
-- Name: afiliaciones_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.afiliaciones_id_seq', 66, true);


--
-- Name: campañas_clientes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public."campañas_clientes_id_seq"', 1, false);


--
-- Name: clientes_comerciales_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.clientes_comerciales_id_seq', 69, true);


--
-- Name: comentarios_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.comentarios_id_seq', 7, true);


--
-- Name: conductores_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.conductores_id_seq', 2, true);


--
-- Name: conversaciones_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.conversaciones_id_seq', 10, true);


--
-- Name: divisas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.divisas_id_seq', 1, false);


--
-- Name: empleados_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.empleados_id_seq', 2, true);


--
-- Name: gestion_clientes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.gestion_clientes_id_seq', 1, false);


--
-- Name: interacciones_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.interacciones_id_seq', 70, true);


--
-- Name: interacciones_inventario_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.interacciones_inventario_id_seq', 36, true);


--
-- Name: intereses_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.intereses_id_seq', 80, true);


--
-- Name: inventario_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.inventario_id_seq', 16, true);


--
-- Name: items_publicacion_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.items_publicacion_id_seq', 76, true);


--
-- Name: mensajes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.mensajes_id_seq', 90, true);


--
-- Name: movimientos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.movimientos_id_seq', 2, true);


--
-- Name: notificaciones_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.notificaciones_id_seq', 64, true);


--
-- Name: ofertas_empleo_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.ofertas_empleo_id_seq', 5, true);


--
-- Name: ordenes_domicilio_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.ordenes_domicilio_id_seq', 1, false);


--
-- Name: productos_pendientes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.productos_pendientes_id_seq', 2, true);


--
-- Name: publicaciones_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.publicaciones_id_seq', 100, true);


--
-- Name: repartidores_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.repartidores_id_seq', 15, true);


--
-- Name: seguimientos_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.seguimientos_id_seq', 74, true);


--
-- Name: solicitudes_empleo_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.solicitudes_empleo_id_seq', 10, true);


--
-- Name: usuarios_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.usuarios_id_seq', 13, true);


--
-- Name: viajes_transporte_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bugakenyi
--

SELECT pg_catalog.setval('public.viajes_transporte_id_seq', 1, false);


--
-- Name: afiliaciones afiliaciones_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.afiliaciones
    ADD CONSTRAINT afiliaciones_pkey PRIMARY KEY (id);


--
-- Name: afiliaciones afiliaciones_usuario_id_repartidor_id_key; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.afiliaciones
    ADD CONSTRAINT afiliaciones_usuario_id_repartidor_id_key UNIQUE (usuario_id, repartidor_id);


--
-- Name: campañas_clientes campañas_clientes_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public."campañas_clientes"
    ADD CONSTRAINT "campañas_clientes_pkey" PRIMARY KEY (id);


--
-- Name: clientes_comerciales clientes_comerciales_cliente_id_negocio_id_key; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.clientes_comerciales
    ADD CONSTRAINT clientes_comerciales_cliente_id_negocio_id_key UNIQUE (cliente_id, negocio_id);


--
-- Name: clientes_comerciales clientes_comerciales_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.clientes_comerciales
    ADD CONSTRAINT clientes_comerciales_pkey PRIMARY KEY (id);


--
-- Name: comentarios comentarios_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.comentarios
    ADD CONSTRAINT comentarios_pkey PRIMARY KEY (id);


--
-- Name: conductores conductores_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.conductores
    ADD CONSTRAINT conductores_pkey PRIMARY KEY (id);


--
-- Name: conversaciones conversaciones_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.conversaciones
    ADD CONSTRAINT conversaciones_pkey PRIMARY KEY (id);


--
-- Name: divisas divisas_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.divisas
    ADD CONSTRAINT divisas_pkey PRIMARY KEY (id);


--
-- Name: empleados empleados_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.empleados
    ADD CONSTRAINT empleados_pkey PRIMARY KEY (id);


--
-- Name: gestion_clientes gestion_clientes_negocio_id_cliente_id_key; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.gestion_clientes
    ADD CONSTRAINT gestion_clientes_negocio_id_cliente_id_key UNIQUE (negocio_id, cliente_id);


--
-- Name: gestion_clientes gestion_clientes_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.gestion_clientes
    ADD CONSTRAINT gestion_clientes_pkey PRIMARY KEY (id);


--
-- Name: interacciones_inventario interacciones_inventario_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.interacciones_inventario
    ADD CONSTRAINT interacciones_inventario_pkey PRIMARY KEY (id);


--
-- Name: interacciones interacciones_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.interacciones
    ADD CONSTRAINT interacciones_pkey PRIMARY KEY (id);


--
-- Name: interacciones interacciones_publicacionid_tipo_usuarioid_key; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.interacciones
    ADD CONSTRAINT interacciones_publicacionid_tipo_usuarioid_key UNIQUE (publicacionid, tipo, usuarioid);


--
-- Name: intereses intereses_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.intereses
    ADD CONSTRAINT intereses_pkey PRIMARY KEY (id);


--
-- Name: intereses intereses_usuario_id_item_id_key; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.intereses
    ADD CONSTRAINT intereses_usuario_id_item_id_key UNIQUE (usuario_id, item_id);


--
-- Name: inventario inventario_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.inventario
    ADD CONSTRAINT inventario_pkey PRIMARY KEY (id);


--
-- Name: items_publicacion items_publicacion_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.items_publicacion
    ADD CONSTRAINT items_publicacion_pkey PRIMARY KEY (id);


--
-- Name: mensajes mensajes_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.mensajes
    ADD CONSTRAINT mensajes_pkey PRIMARY KEY (id);


--
-- Name: movimientos movimientos_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.movimientos
    ADD CONSTRAINT movimientos_pkey PRIMARY KEY (id);


--
-- Name: notificaciones notificaciones_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.notificaciones
    ADD CONSTRAINT notificaciones_pkey PRIMARY KEY (id);


--
-- Name: ofertas_empleo ofertas_empleo_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.ofertas_empleo
    ADD CONSTRAINT ofertas_empleo_pkey PRIMARY KEY (id);


--
-- Name: ordenes_domicilio ordenes_domicilio_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.ordenes_domicilio
    ADD CONSTRAINT ordenes_domicilio_pkey PRIMARY KEY (id);


--
-- Name: productos_pendientes productos_pendientes_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.productos_pendientes
    ADD CONSTRAINT productos_pendientes_pkey PRIMARY KEY (id);


--
-- Name: publicaciones publicaciones_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.publicaciones
    ADD CONSTRAINT publicaciones_pkey PRIMARY KEY (id);


--
-- Name: repartidores repartidores_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.repartidores
    ADD CONSTRAINT repartidores_pkey PRIMARY KEY (id);


--
-- Name: seguimientos seguimientos_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.seguimientos
    ADD CONSTRAINT seguimientos_pkey PRIMARY KEY (id);


--
-- Name: seguimientos seguimientos_seguidor_id_seguido_id_key; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.seguimientos
    ADD CONSTRAINT seguimientos_seguidor_id_seguido_id_key UNIQUE (seguidor_id, seguido_id);


--
-- Name: solicitudes_empleo solicitudes_empleo_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.solicitudes_empleo
    ADD CONSTRAINT solicitudes_empleo_pkey PRIMARY KEY (id);


--
-- Name: usuarios usuarios_email_key; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_email_key UNIQUE (email);


--
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- Name: viajes_transporte viajes_transporte_pkey; Type: CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.viajes_transporte
    ADD CONSTRAINT viajes_transporte_pkey PRIMARY KEY (id);


--
-- Name: idx_conversacion_id; Type: INDEX; Schema: public; Owner: bugakenyi
--

CREATE INDEX idx_conversacion_id ON public.mensajes USING btree (conversacion_id);


--
-- Name: idx_creado_en; Type: INDEX; Schema: public; Owner: bugakenyi
--

CREATE INDEX idx_creado_en ON public.mensajes USING btree (creado_en DESC);


--
-- Name: idx_emisor_id; Type: INDEX; Schema: public; Owner: bugakenyi
--

CREATE INDEX idx_emisor_id ON public.mensajes USING btree (emisor_id);


--
-- Name: idx_receptor_id; Type: INDEX; Schema: public; Owner: bugakenyi
--

CREATE INDEX idx_receptor_id ON public.mensajes USING btree (receptor_id);


--
-- Name: afiliaciones afiliaciones_repartidor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.afiliaciones
    ADD CONSTRAINT afiliaciones_repartidor_id_fkey FOREIGN KEY (repartidor_id) REFERENCES public.repartidores(id) ON DELETE CASCADE;


--
-- Name: afiliaciones afiliaciones_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.afiliaciones
    ADD CONSTRAINT afiliaciones_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: campañas_clientes campañas_clientes_negocio_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public."campañas_clientes"
    ADD CONSTRAINT "campañas_clientes_negocio_id_fkey" FOREIGN KEY (negocio_id) REFERENCES public.usuarios(id);


--
-- Name: clientes_comerciales clientes_comerciales_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.clientes_comerciales
    ADD CONSTRAINT clientes_comerciales_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.usuarios(id);


--
-- Name: clientes_comerciales clientes_comerciales_negocio_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.clientes_comerciales
    ADD CONSTRAINT clientes_comerciales_negocio_id_fkey FOREIGN KEY (negocio_id) REFERENCES public.usuarios(id);


--
-- Name: comentarios comentarios_publicacionid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.comentarios
    ADD CONSTRAINT comentarios_publicacionid_fkey FOREIGN KEY (publicacionid) REFERENCES public.publicaciones(id);


--
-- Name: comentarios comentarios_usuarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.comentarios
    ADD CONSTRAINT comentarios_usuarioid_fkey FOREIGN KEY (usuarioid) REFERENCES public.usuarios(id);


--
-- Name: conductores conductores_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.conductores
    ADD CONSTRAINT conductores_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: conversaciones conversaciones_emisor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.conversaciones
    ADD CONSTRAINT conversaciones_emisor_id_fkey FOREIGN KEY (emisor_id) REFERENCES public.usuarios(id);


--
-- Name: conversaciones conversaciones_receptor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.conversaciones
    ADD CONSTRAINT conversaciones_receptor_id_fkey FOREIGN KEY (receptor_id) REFERENCES public.usuarios(id);


--
-- Name: divisas divisas_usuarioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.divisas
    ADD CONSTRAINT divisas_usuarioid_fkey FOREIGN KEY (usuarioid) REFERENCES public.usuarios(id);


--
-- Name: empleados empleados_negocio_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.empleados
    ADD CONSTRAINT empleados_negocio_id_fkey FOREIGN KEY (negocio_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: gestion_clientes gestion_clientes_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.gestion_clientes
    ADD CONSTRAINT gestion_clientes_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.usuarios(id);


--
-- Name: gestion_clientes gestion_clientes_negocio_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.gestion_clientes
    ADD CONSTRAINT gestion_clientes_negocio_id_fkey FOREIGN KEY (negocio_id) REFERENCES public.usuarios(id);


--
-- Name: interacciones_inventario interacciones_inventario_producto_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.interacciones_inventario
    ADD CONSTRAINT interacciones_inventario_producto_id_fkey FOREIGN KEY (item_id) REFERENCES public.inventario(id) ON DELETE CASCADE;


--
-- Name: interacciones_inventario interacciones_inventario_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.interacciones_inventario
    ADD CONSTRAINT interacciones_inventario_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: intereses intereses_item_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.intereses
    ADD CONSTRAINT intereses_item_id_fkey FOREIGN KEY (item_id) REFERENCES public.items_publicacion(id) ON DELETE CASCADE;


--
-- Name: intereses intereses_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.intereses
    ADD CONSTRAINT intereses_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: inventario inventario_negocioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.inventario
    ADD CONSTRAINT inventario_negocioid_fkey FOREIGN KEY (negocioid) REFERENCES public.usuarios(id);


--
-- Name: items_publicacion items_publicacion_publicacion_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.items_publicacion
    ADD CONSTRAINT items_publicacion_publicacion_id_fkey FOREIGN KEY (publicacion_id) REFERENCES public.publicaciones(id) ON DELETE CASCADE;


--
-- Name: mensajes mensajes_conversacion_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.mensajes
    ADD CONSTRAINT mensajes_conversacion_id_fkey FOREIGN KEY (conversacion_id) REFERENCES public.conversaciones(id);


--
-- Name: mensajes mensajes_emisor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.mensajes
    ADD CONSTRAINT mensajes_emisor_id_fkey FOREIGN KEY (emisor_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: mensajes mensajes_receptor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.mensajes
    ADD CONSTRAINT mensajes_receptor_id_fkey FOREIGN KEY (receptor_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: movimientos movimientos_negocioid_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.movimientos
    ADD CONSTRAINT movimientos_negocioid_fkey FOREIGN KEY (negocioid) REFERENCES public.usuarios(id);


--
-- Name: notificaciones notificaciones_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.notificaciones
    ADD CONSTRAINT notificaciones_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id);


--
-- Name: ofertas_empleo ofertas_empleo_negocio_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.ofertas_empleo
    ADD CONSTRAINT ofertas_empleo_negocio_id_fkey FOREIGN KEY (negocio_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: ordenes_domicilio ordenes_domicilio_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.ordenes_domicilio
    ADD CONSTRAINT ordenes_domicilio_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: ordenes_domicilio ordenes_domicilio_negocio_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.ordenes_domicilio
    ADD CONSTRAINT ordenes_domicilio_negocio_id_fkey FOREIGN KEY (negocio_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: ordenes_domicilio ordenes_domicilio_publicacion_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.ordenes_domicilio
    ADD CONSTRAINT ordenes_domicilio_publicacion_id_fkey FOREIGN KEY (publicacion_id) REFERENCES public.publicaciones(id) ON DELETE CASCADE;


--
-- Name: ordenes_domicilio ordenes_domicilio_repartidor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.ordenes_domicilio
    ADD CONSTRAINT ordenes_domicilio_repartidor_id_fkey FOREIGN KEY (repartidor_id) REFERENCES public.repartidores(id);


--
-- Name: productos_pendientes productos_pendientes_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.productos_pendientes
    ADD CONSTRAINT productos_pendientes_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id);


--
-- Name: repartidores repartidores_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.repartidores
    ADD CONSTRAINT repartidores_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: seguimientos seguimientos_seguido_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.seguimientos
    ADD CONSTRAINT seguimientos_seguido_id_fkey FOREIGN KEY (seguido_id) REFERENCES public.usuarios(id);


--
-- Name: seguimientos seguimientos_seguidor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.seguimientos
    ADD CONSTRAINT seguimientos_seguidor_id_fkey FOREIGN KEY (seguidor_id) REFERENCES public.usuarios(id);


--
-- Name: solicitudes_empleo solicitudes_empleo_oferta_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.solicitudes_empleo
    ADD CONSTRAINT solicitudes_empleo_oferta_id_fkey FOREIGN KEY (oferta_id) REFERENCES public.ofertas_empleo(id) ON DELETE CASCADE;


--
-- Name: solicitudes_empleo solicitudes_empleo_usuario_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.solicitudes_empleo
    ADD CONSTRAINT solicitudes_empleo_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: viajes_transporte viajes_transporte_cliente_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.viajes_transporte
    ADD CONSTRAINT viajes_transporte_cliente_id_fkey FOREIGN KEY (cliente_id) REFERENCES public.usuarios(id) ON DELETE CASCADE;


--
-- Name: viajes_transporte viajes_transporte_conductor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bugakenyi
--

ALTER TABLE ONLY public.viajes_transporte
    ADD CONSTRAINT viajes_transporte_conductor_id_fkey FOREIGN KEY (conductor_id) REFERENCES public.conductores(id) ON DELETE CASCADE;


--
-- Name: TABLE "campañas_clientes"; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public."campañas_clientes" TO rovaldymichel;


--
-- Name: TABLE clientes_comerciales; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.clientes_comerciales TO rovaldymichel;


--
-- Name: TABLE comentarios; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.comentarios TO rovaldymichel;


--
-- Name: TABLE divisas; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.divisas TO rovaldymichel;


--
-- Name: TABLE empleados; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.empleados TO rovaldymichel;


--
-- Name: TABLE gestion_clientes; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.gestion_clientes TO rovaldymichel;


--
-- Name: TABLE interacciones; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.interacciones TO rovaldymichel;


--
-- Name: TABLE inventario; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.inventario TO rovaldymichel;


--
-- Name: TABLE movimientos; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.movimientos TO rovaldymichel;


--
-- Name: TABLE ofertas_empleo; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.ofertas_empleo TO rovaldymichel;


--
-- Name: TABLE publicaciones; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.publicaciones TO rovaldymichel;


--
-- Name: TABLE seguimientos; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.seguimientos TO rovaldymichel;


--
-- Name: TABLE solicitudes_empleo; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.solicitudes_empleo TO rovaldymichel;


--
-- Name: TABLE usuarios; Type: ACL; Schema: public; Owner: bugakenyi
--

GRANT ALL ON TABLE public.usuarios TO rovaldymichel;


--
-- PostgreSQL database dump complete
--

