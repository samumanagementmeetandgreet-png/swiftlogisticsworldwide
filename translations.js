// Multi-Language Support - Localization System
const translations = {
    en: {
        // Navigation
        nav: {
            home: "Home",
            services: "Services",
            createShipment: "Create Shipment",
            trackPackage: "Track Package",
            chatSupport: "Chat Support",
            admin: "Admin",
            contact: "Contact",
            language: "Language"
        },
        
        // Hero Section
        hero: {
            title: "SWIFT INTERNATIONAL LOGISTICS",
            subtitle: "Fast, Reliable, and Secure Global Delivery Solutions",
            ctaButton: "Create Shipment"
        },
        
        // Services Section
        services: {
            title: "Our Services",
            landTransport: {
                name: "Land Transport",
                desc: "Fast and reliable ground delivery across all regions"
            },
            airFreight: {
                name: "Air Freight",
                desc: "Express international shipping with rapid delivery"
            },
            maritime: {
                name: "Maritime Shipping",
                desc: "Cost-effective ocean freight solutions"
            },
            packaging: {
                name: "Packaging",
                desc: "Professional packaging and secure handling"
            },
            tracking: {
                name: "Real-Time Tracking",
                desc: "24/7 GPS tracking and live updates"
            },
            support: {
                name: "Customer Support",
                desc: "Round-the-clock support and assistance"
            }
        },
        
        // Shipment Form
        shipmentForm: {
            title: "Create New Shipment",
            senderDetails: "Sender Details",
            senderName: "Sender Name",
            senderEmail: "Sender Email",
            senderPhone: "Sender Phone",
            senderAddress: "Sender Address",
            recipientDetails: "Recipient Details",
            recipientName: "Recipient Name",
            recipientEmail: "Recipient Email",
            recipientPhone: "Recipient Phone",
            recipientAddress: "Recipient Address",
            shipmentDetails: "Shipment Details",
            packageType: "Package Type",
            weight: "Weight (kg)",
            dimensions: "Dimensions (L×W×H cm)",
            description: "Description",
            serviceType: "Service Type",
            deliveryDate: "Expected Delivery Date",
            proofOfPackage: "Proof of Package (Image)",
            dragDropFile: "Drag and drop image here or click to upload",
            acceptedFormats: "Accepted: JPG, PNG, PDF",
            submitButton: "Create Shipment",
            resetButton: "Reset",
            successMessage: "Shipment created successfully!",
            trackingId: "Your Tracking ID:"
        },
        
        // Tracking Page
        tracking: {
            title: "Track Your Shipment",
            searchPlaceholder: "Enter Tracking ID",
            searchButton: "Search",
            shipmentNotFound: "Shipment not found",
            shipmentInfo: "Shipment Information",
            trackingId: "Tracking ID",
            status: "Status",
            sender: "Sender",
            recipient: "Recipient",
            origin: "Origin",
            destination: "Destination",
            estimatedDelivery: "Estimated Delivery",
            timeline: "Delivery Timeline",
            ratings: "Ratings & Reviews",
            submitRating: "Submit Rating",
            viewAllRatings: "View All Ratings",
            noRatings: "No ratings yet"
        },
        
        // Chat
        chat: {
            title: "Customer Support Chat",
            sendMessage: "Send",
            typeMessage: "Type a message...",
            chatHeader: "Chat with Support Team",
            onlineStatus: "Online",
            offlineStatus: "Offline",
            supportTeam: "Support Team"
        },
        
        // Admin Panel
        admin: {
            title: "Admin Dashboard",
            login: "Admin Login",
            username: "Username",
            password: "Password",
            loginButton: "Login",
            logout: "Logout",
            dashboard: "Dashboard",
            statistics: "Statistics",
            totalShipments: "Total Shipments",
            activeShipments: "Active Shipments",
            deliveredShipments: "Delivered Shipments",
            totalRevenue: "Total Revenue",
            shipments: "Shipments",
            manageShipments: "Manage Shipments",
            users: "Users",
            manageUsers: "Manage Users",
            reports: "Reports",
            viewReports: "View Reports",
            settings: "Settings",
            accountSettings: "Account Settings",
            updateProfile: "Update Profile",
            changePassword: "Change Password",
            edit: "Edit",
            delete: "Delete",
            save: "Save",
            cancel: "Cancel"
        },
        
        // Status Messages
        status: {
            pending: "Pending",
            inTransit: "In Transit",
            delivered: "Delivered",
            onHold: "On Hold",
            customsClearance: "Customs Clearance",
            failed: "Failed",
            cancelled: "Cancelled"
        },
        
        // Common Actions
        common: {
            loading: "Loading...",
            error: "Error",
            success: "Success",
            warning: "Warning",
            info: "Information",
            close: "Close",
            confirm: "Confirm",
            yes: "Yes",
            no: "No",
            back: "Back",
            next: "Next",
            previous: "Previous",
            download: "Download",
            print: "Print",
            share: "Share",
            report: "Report"
        },
        
        // Footer
        footer: {
            about: "About Us",
            services: "Services",
            privacy: "Privacy Policy",
            terms: "Terms of Service",
            contact: "Contact Us",
            copyright: "© 2026 SWIFT International Logistics. All rights reserved."
        }
    },
    
    es: {
        nav: {
            home: "Inicio",
            services: "Servicios",
            createShipment: "Crear Envío",
            trackPackage: "Rastrear Paquete",
            chatSupport: "Chat de Apoyo",
            admin: "Administrador",
            contact: "Contacto",
            language: "Idioma"
        },
        hero: {
            title: "SWIFT LOGÍSTICA INTERNACIONAL",
            subtitle: "Soluciones de Entrega Global Rápidas, Confiables y Seguras",
            ctaButton: "Crear Envío"
        },
        services: {
            title: "Nuestros Servicios",
            landTransport: {
                name: "Transporte Terrestre",
                desc: "Entrega terrestre rápida y confiable en todas las regiones"
            },
            airFreight: {
                name: "Flete Aéreo",
                desc: "Envío internacional exprés con entrega rápida"
            },
            maritime: {
                name: "Envío Marítimo",
                desc: "Soluciones de flete marítimo rentables"
            },
            packaging: {
                name: "Embalaje",
                desc: "Embalaje profesional y manejo seguro"
            },
            tracking: {
                name: "Rastreo en Tiempo Real",
                desc: "Rastreo GPS 24/7 y actualizaciones en vivo"
            },
            support: {
                name: "Atención al Cliente",
                desc: "Apoyo y asistencia disponibles las 24 horas"
            }
        },
        shipmentForm: {
            title: "Crear Nuevo Envío",
            senderDetails: "Detalles del Remitente",
            senderName: "Nombre del Remitente",
            senderEmail: "Correo del Remitente",
            senderPhone: "Teléfono del Remitente",
            senderAddress: "Dirección del Remitente",
            recipientDetails: "Detalles del Destinatario",
            recipientName: "Nombre del Destinatario",
            recipientEmail: "Correo del Destinatario",
            recipientPhone: "Teléfono del Destinatario",
            recipientAddress: "Dirección del Destinatario",
            shipmentDetails: "Detalles del Envío",
            packageType: "Tipo de Paquete",
            weight: "Peso (kg)",
            dimensions: "Dimensiones (A×A×P cm)",
            description: "Descripción",
            serviceType: "Tipo de Servicio",
            deliveryDate: "Fecha de Entrega Estimada",
            proofOfPackage: "Prueba del Paquete (Imagen)",
            dragDropFile: "Arrastra y suelta la imagen aquí o haz clic para cargar",
            acceptedFormats: "Aceptado: JPG, PNG, PDF",
            submitButton: "Crear Envío",
            resetButton: "Restablecer",
            successMessage: "¡Envío creado exitosamente!",
            trackingId: "Tu ID de Rastreo:"
        },
        tracking: {
            title: "Rastrear Tu Envío",
            searchPlaceholder: "Ingresa el ID de Rastreo",
            searchButton: "Buscar",
            shipmentNotFound: "Envío no encontrado",
            shipmentInfo: "Información del Envío",
            trackingId: "ID de Rastreo",
            status: "Estado",
            sender: "Remitente",
            recipient: "Destinatario",
            origin: "Origen",
            destination: "Destino",
            estimatedDelivery: "Entrega Estimada",
            timeline: "Cronograma de Entrega",
            ratings: "Calificaciones y Reseñas",
            submitRating: "Enviar Calificación",
            viewAllRatings: "Ver Todas las Calificaciones",
            noRatings: "Sin calificaciones aún"
        },
        chat: {
            title: "Chat de Atención al Cliente",
            sendMessage: "Enviar",
            typeMessage: "Escribe un mensaje...",
            chatHeader: "Chat con el Equipo de Soporte",
            onlineStatus: "En línea",
            offlineStatus: "Desconectado",
            supportTeam: "Equipo de Soporte"
        },
        admin: {
            title: "Panel de Administrador",
            login: "Inicio de Sesión de Administrador",
            username: "Usuario",
            password: "Contraseña",
            loginButton: "Iniciar Sesión",
            logout: "Cerrar Sesión",
            dashboard: "Panel de Control",
            statistics: "Estadísticas",
            totalShipments: "Total de Envíos",
            activeShipments: "Envíos Activos",
            deliveredShipments: "Envíos Entregados",
            totalRevenue: "Ingresos Totales",
            shipments: "Envíos",
            manageShipments: "Gestionar Envíos",
            users: "Usuarios",
            manageUsers: "Gestionar Usuarios",
            reports: "Reportes",
            viewReports: "Ver Reportes",
            settings: "Configuración",
            accountSettings: "Configuración de Cuenta",
            updateProfile: "Actualizar Perfil",
            changePassword: "Cambiar Contraseña",
            edit: "Editar",
            delete: "Eliminar",
            save: "Guardar",
            cancel: "Cancelar"
        },
        status: {
            pending: "Pendiente",
            inTransit: "En Tránsito",
            delivered: "Entregado",
            onHold: "En Espera",
            customsClearance: "Despacho de Aduanas",
            failed: "Fallido",
            cancelled: "Cancelado"
        },
        common: {
            loading: "Cargando...",
            error: "Error",
            success: "Éxito",
            warning: "Advertencia",
            info: "Información",
            close: "Cerrar",
            confirm: "Confirmar",
            yes: "Sí",
            no: "No",
            back: "Atrás",
            next: "Siguiente",
            previous: "Anterior",
            download: "Descargar",
            print: "Imprimir",
            share: "Compartir",
            report: "Reportar"
        },
        footer: {
            about: "Acerca de Nosotros",
            services: "Servicios",
            privacy: "Política de Privacidad",
            terms: "Términos de Servicio",
            contact: "Contáctenos",
            copyright: "© 2026 SWIFT Logística Internacional. Todos los derechos reservados."
        }
    },
    
    fr: {
        nav: {
            home: "Accueil",
            services: "Services",
            createShipment: "Créer un Envoi",
            trackPackage: "Suivre un Colis",
            chatSupport: "Support Chat",
            admin: "Admin",
            contact: "Contact",
            language: "Langue"
        },
        hero: {
            title: "SWIFT LOGISTIQUE INTERNATIONALE",
            subtitle: "Solutions de Livraison Mondiale Rapides, Fiables et Sécurisées",
            ctaButton: "Créer un Envoi"
        },
        services: {
            title: "Nos Services",
            landTransport: {
                name: "Transport Terrestre",
                desc: "Livraison terrestre rapide et fiable dans toutes les régions"
            },
            airFreight: {
                name: "Transport Aérien",
                desc: "Expédition internationale express avec livraison rapide"
            },
            maritime: {
                name: "Transport Maritime",
                desc: "Solutions de fret maritime rentables"
            },
            packaging: {
                name: "Emballage",
                desc: "Emballage professionnel et manipulation sécurisée"
            },
            tracking: {
                name: "Suivi en Temps Réel",
                desc: "Suivi GPS 24h/24 et mises à jour en direct"
            },
            support: {
                name: "Support Client",
                desc: "Support et assistance disponibles 24h/24"
            }
        },
        shipmentForm: {
            title: "Créer un Nouvel Envoi",
            senderDetails: "Détails de l'Expéditeur",
            senderName: "Nom de l'Expéditeur",
            senderEmail: "Email de l'Expéditeur",
            senderPhone: "Téléphone de l'Expéditeur",
            senderAddress: "Adresse de l'Expéditeur",
            recipientDetails: "Détails du Destinataire",
            recipientName: "Nom du Destinataire",
            recipientEmail: "Email du Destinataire",
            recipientPhone: "Téléphone du Destinataire",
            recipientAddress: "Adresse du Destinataire",
            shipmentDetails: "Détails de l'Envoi",
            packageType: "Type de Colis",
            weight: "Poids (kg)",
            dimensions: "Dimensions (L×L×H cm)",
            description: "Description",
            serviceType: "Type de Service",
            deliveryDate: "Date de Livraison Estimée",
            proofOfPackage: "Preuve du Colis (Image)",
            dragDropFile: "Glissez-déposez l'image ici ou cliquez pour télécharger",
            acceptedFormats: "Accepté: JPG, PNG, PDF",
            submitButton: "Créer l'Envoi",
            resetButton: "Réinitialiser",
            successMessage: "Envoi créé avec succès!",
            trackingId: "Votre ID de Suivi:"
        },
        tracking: {
            title: "Suivre Votre Envoi",
            searchPlaceholder: "Entrez l'ID de Suivi",
            searchButton: "Rechercher",
            shipmentNotFound: "Envoi non trouvé",
            shipmentInfo: "Informations sur l'Envoi",
            trackingId: "ID de Suivi",
            status: "Statut",
            sender: "Expéditeur",
            recipient: "Destinataire",
            origin: "Origine",
            destination: "Destination",
            estimatedDelivery: "Livraison Estimée",
            timeline: "Chronologie de la Livraison",
            ratings: "Évaluations et Avis",
            submitRating: "Soumettre une Évaluation",
            viewAllRatings: "Voir Toutes les Évaluations",
            noRatings: "Pas d'évaluations pour l'instant"
        },
        chat: {
            title: "Chat Support Client",
            sendMessage: "Envoyer",
            typeMessage: "Tapez un message...",
            chatHeader: "Chat avec l'Équipe de Support",
            onlineStatus: "En Ligne",
            offlineStatus: "Hors Ligne",
            supportTeam: "Équipe de Support"
        },
        admin: {
            title: "Tableau de Bord Admin",
            login: "Connexion Admin",
            username: "Nom d'utilisateur",
            password: "Mot de passe",
            loginButton: "Se Connecter",
            logout: "Se Déconnecter",
            dashboard: "Tableau de Bord",
            statistics: "Statistiques",
            totalShipments: "Total des Envois",
            activeShipments: "Envois Actifs",
            deliveredShipments: "Envois Livrés",
            totalRevenue: "Revenu Total",
            shipments: "Envois",
            manageShipments: "Gérer les Envois",
            users: "Utilisateurs",
            manageUsers: "Gérer les Utilisateurs",
            reports: "Rapports",
            viewReports: "Voir les Rapports",
            settings: "Paramètres",
            accountSettings: "Paramètres du Compte",
            updateProfile: "Mettre à Jour le Profil",
            changePassword: "Changer le Mot de Passe",
            edit: "Modifier",
            delete: "Supprimer",
            save: "Enregistrer",
            cancel: "Annuler"
        },
        status: {
            pending: "En Attente",
            inTransit: "En Transit",
            delivered: "Livré",
            onHold: "En Attente",
            customsClearance: "Dédouanement",
            failed: "Échoué",
            cancelled: "Annulé"
        },
        common: {
            loading: "Chargement...",
            error: "Erreur",
            success: "Succès",
            warning: "Avertissement",
            info: "Information",
            close: "Fermer",
            confirm: "Confirmer",
            yes: "Oui",
            no: "Non",
            back: "Retour",
            next: "Suivant",
            previous: "Précédent",
            download: "Télécharger",
            print: "Imprimer",
            share: "Partager",
            report: "Signaler"
        },
        footer: {
            about: "À Propos de Nous",
            services: "Services",
            privacy: "Politique de Confidentialité",
            terms: "Conditions de Service",
            contact: "Nous Contacter",
            copyright: "© 2026 SWIFT Logistique Internationale. Tous droits réservés."
        }
    },
    
    de: {
        nav: {
            home: "Startseite",
            services: "Dienstleistungen",
            createShipment: "Sendung Erstellen",
            trackPackage: "Paket Verfolgen",
            chatSupport: "Chat-Unterstützung",
            admin: "Administrator",
            contact: "Kontakt",
            language: "Sprache"
        },
        hero: {
            title: "SWIFT INTERNATIONALE LOGISTIK",
            subtitle: "Schnelle, Zuverlässige und Sichere Globale Lieferlösungen",
            ctaButton: "Sendung Erstellen"
        },
        services: {
            title: "Unsere Dienstleistungen",
            landTransport: {
                name: "Landverkehr",
                desc: "Schnelle und zuverlässige Bodenlieferung in alle Regionen"
            },
            airFreight: {
                name: "Luftfracht",
                desc: "Express-Internationaltransport mit schneller Lieferung"
            },
            maritime: {
                name: "Seefracht",
                desc: "Kostengünstige Seefrachttlösungen"
            },
            packaging: {
                name: "Verpackung",
                desc: "Professionelle Verpackung und sichere Handhabung"
            },
            tracking: {
                name: "Echtzeitverfolgung",
                desc: "24/7 GPS-Verfolgung und Live-Updates"
            },
            support: {
                name: "Kundensupport",
                desc: "Rund-um-die-Uhr-Unterstützung und Hilfe"
            }
        },
        shipmentForm: {
            title: "Neue Sendung Erstellen",
            senderDetails: "Absenderdetails",
            senderName: "Name des Absenders",
            senderEmail: "E-Mail des Absenders",
            senderPhone: "Telefon des Absenders",
            senderAddress: "Adresse des Absenders",
            recipientDetails: "Empfängerdetails",
            recipientName: "Name des Empfängers",
            recipientEmail: "E-Mail des Empfängers",
            recipientPhone: "Telefon des Empfängers",
            recipientAddress: "Adresse des Empfängers",
            shipmentDetails: "Sendungsdetails",
            packageType: "Pakettyp",
            weight: "Gewicht (kg)",
            dimensions: "Abmessungen (L×B×H cm)",
            description: "Beschreibung",
            serviceType: "Service-Typ",
            deliveryDate: "Voraussichtliches Lieferdatum",
            proofOfPackage: "Paketnachweis (Bild)",
            dragDropFile: "Bild hier ablegen oder zum Hochladen klicken",
            acceptedFormats: "Akzeptiert: JPG, PNG, PDF",
            submitButton: "Sendung Erstellen",
            resetButton: "Zurücksetzen",
            successMessage: "Sendung erfolgreich erstellt!",
            trackingId: "Ihre Verfolgungsnummer:"
        },
        tracking: {
            title: "Ihre Sendung Verfolgen",
            searchPlaceholder: "Verfolgungsnummer eingeben",
            searchButton: "Suchen",
            shipmentNotFound: "Sendung nicht gefunden",
            shipmentInfo: "Sendungsinformationen",
            trackingId: "Verfolgungsnummer",
            status: "Status",
            sender: "Absender",
            recipient: "Empfänger",
            origin: "Herkunft",
            destination: "Bestimmungsort",
            estimatedDelivery: "Voraussichtliche Lieferung",
            timeline: "Lieferzeitplan",
            ratings: "Bewertungen und Rezensionen",
            submitRating: "Bewertung Einreichen",
            viewAllRatings: "Alle Bewertungen Anzeigen",
            noRatings: "Noch keine Bewertungen"
        },
        chat: {
            title: "Kundensupport Chat",
            sendMessage: "Senden",
            typeMessage: "Nachricht eingeben...",
            chatHeader: "Chat mit dem Support-Team",
            onlineStatus: "Online",
            offlineStatus: "Offline",
            supportTeam: "Support-Team"
        },
        admin: {
            title: "Admin-Dashboard",
            login: "Administrator-Anmeldung",
            username: "Benutzername",
            password: "Passwort",
            loginButton: "Anmelden",
            logout: "Abmelden",
            dashboard: "Dashboard",
            statistics: "Statistiken",
            totalShipments: "Gesamtsendungen",
            activeShipments: "Aktive Sendungen",
            deliveredShipments: "Zugestellte Sendungen",
            totalRevenue: "Gesamtumsatz",
            shipments: "Sendungen",
            manageShipments: "Sendungen Verwalten",
            users: "Benutzer",
            manageUsers: "Benutzer Verwalten",
            reports: "Berichte",
            viewReports: "Berichte Anzeigen",
            settings: "Einstellungen",
            accountSettings: "Kontoeinstellungen",
            updateProfile: "Profil Aktualisieren",
            changePassword: "Passwort Ändern",
            edit: "Bearbeiten",
            delete: "Löschen",
            save: "Speichern",
            cancel: "Abbrechen"
        },
        status: {
            pending: "Ausstehend",
            inTransit: "In Transit",
            delivered: "Zugestellt",
            onHold: "Halten",
            customsClearance: "Zollabfertigung",
            failed: "Fehlgeschlagen",
            cancelled: "Abgebrochen"
        },
        common: {
            loading: "Wird geladen...",
            error: "Fehler",
            success: "Erfolg",
            warning: "Warnung",
            info: "Information",
            close: "Schließen",
            confirm: "Bestätigen",
            yes: "Ja",
            no: "Nein",
            back: "Zurück",
            next: "Weiter",
            previous: "Zurück",
            download: "Herunterladen",
            print: "Drucken",
            share: "Teilen",
            report: "Bericht"
        },
        footer: {
            about: "Über Uns",
            services: "Dienstleistungen",
            privacy: "Datenschutzerklärung",
            terms: "Nutzungsbedingungen",
            contact: "Kontaktiere Uns",
            copyright: "© 2026 SWIFT Internationale Logistik. Alle Rechte vorbehalten."
        }
    },
    
    zh: {
        nav: {
            home: "首页",
            services: "服务",
            createShipment: "创建货运",
            trackPackage: "追踪包裹",
            chatSupport: "聊天支持",
            admin: "管理员",
            contact: "联系",
            language: "语言"
        },
        hero: {
            title: "SWIFT国际物流",
            subtitle: "快速、可靠和安全的全球递送解决方案",
            ctaButton: "创建货运"
        },
        services: {
            title: "我们的服务",
            landTransport: {
                name: "陆地运输",
                desc: "快速可靠的全地区地面递送"
            },
            airFreight: {
                name: "空运",
                desc: "快速送达的国际快递运输"
            },
            maritime: {
                name: "海运",
                desc: "经济高效的海洋货运解决方案"
            },
            packaging: {
                name: "包装",
                desc: "专业包装和安全处理"
            },
            tracking: {
                name: "实时追踪",
                desc: "24/7 GPS追踪和实时更新"
            },
            support: {
                name: "客户支持",
                desc: "全天候支持和协助"
            }
        },
        shipmentForm: {
            title: "创建新货运",
            senderDetails: "寄件人详情",
            senderName: "寄件人名称",
            senderEmail: "寄件人邮箱",
            senderPhone: "寄件人电话",
            senderAddress: "寄件人地址",
            recipientDetails: "收件人详情",
            recipientName: "收件人名称",
            recipientEmail: "收件人邮箱",
            recipientPhone: "收件人电话",
            recipientAddress: "收件人地址",
            shipmentDetails: "货运详情",
            packageType: "包裹类型",
            weight: "重量 (千克)",
            dimensions: "尺寸 (长×宽×高 厘米)",
            description: "描述",
            serviceType: "服务类型",
            deliveryDate: "预计配送日期",
            proofOfPackage: "包裹凭证 (图片)",
            dragDropFile: "拖放图片到此处或点击上传",
            acceptedFormats: "接受格式: JPG, PNG, PDF",
            submitButton: "创建货运",
            resetButton: "重置",
            successMessage: "货运创建成功!",
            trackingId: "您的追踪ID:"
        },
        tracking: {
            title: "追踪您的货运",
            searchPlaceholder: "输入追踪ID",
            searchButton: "搜索",
            shipmentNotFound: "未找到货运",
            shipmentInfo: "货运信息",
            trackingId: "追踪ID",
            status: "状态",
            sender: "寄件人",
            recipient: "收件人",
            origin: "起点",
            destination: "目的地",
            estimatedDelivery: "预计配送",
            timeline: "配送时间表",
            ratings: "评分和评价",
            submitRating: "提交评分",
            viewAllRatings: "查看所有评分",
            noRatings: "暂无评分"
        },
        chat: {
            title: "客户支持聊天",
            sendMessage: "发送",
            typeMessage: "输入消息...",
            chatHeader: "与支持团队聊天",
            onlineStatus: "在线",
            offlineStatus: "离线",
            supportTeam: "支持团队"
        },
        admin: {
            title: "管理员仪表板",
            login: "管理员登录",
            username: "用户名",
            password: "密码",
            loginButton: "登录",
            logout: "登出",
            dashboard: "仪表板",
            statistics: "统计",
            totalShipments: "总货运数",
            activeShipments: "活跃货运",
            deliveredShipments: "已送达货运",
            totalRevenue: "总收入",
            shipments: "货运",
            manageShipments: "管理货运",
            users: "用户",
            manageUsers: "管理用户",
            reports: "报告",
            viewReports: "查看报告",
            settings: "设置",
            accountSettings: "账户设置",
            updateProfile: "更新个人资料",
            changePassword: "更改密码",
            edit: "编辑",
            delete: "删除",
            save: "保存",
            cancel: "取消"
        },
        status: {
            pending: "待处理",
            inTransit: "运输中",
            delivered: "已送达",
            onHold: "保留",
            customsClearance: "清关",
            failed: "失败",
            cancelled: "已取消"
        },
        common: {
            loading: "加载中...",
            error: "错误",
            success: "成功",
            warning: "警告",
            info: "信息",
            close: "关闭",
            confirm: "确认",
            yes: "是",
            no: "否",
            back: "返回",
            next: "下一步",
            previous: "上一步",
            download: "下载",
            print: "打印",
            share: "分享",
            report: "报告"
        },
        footer: {
            about: "关于我们",
            services: "服务",
            privacy: "隐私政策",
            terms: "服务条款",
            contact: "联系我们",
            copyright: "© 2026 SWIFT国际物流。保留所有权利。"
        }
    },
    
    ar: {
        nav: {
            home: "الصفحة الرئيسية",
            services: "الخدمات",
            createShipment: "إنشاء شحنة",
            trackPackage: "تتبع الطرد",
            chatSupport: "دعم الدردشة",
            admin: "مسؤول",
            contact: "اتصل",
            language: "اللغة"
        },
        hero: {
            title: "سويفت اللوجستيات الدولية",
            subtitle: "حلول التسليم العالمية السريعة والموثوقة والآمنة",
            ctaButton: "إنشاء شحنة"
        },
        services: {
            title: "خدماتنا",
            landTransport: {
                name: "النقل البري",
                desc: "توصيل برّي سريع وموثوق في جميع المناطق"
            },
            airFreight: {
                name: "الشحن الجوي",
                desc: "الشحن الدولي السريع مع التسليم السريع"
            },
            maritime: {
                name: "الشحن البحري",
                desc: "حلول الشحن البحري الفعالة من حيث التكلفة"
            },
            packaging: {
                name: "التغليف",
                desc: "التغليف الاحترافي والتعامل الآمن"
            },
            tracking: {
                name: "التتبع في الوقت الفعلي",
                desc: "تتبع GPS 24/7 والتحديثات المباشرة"
            },
            support: {
                name: "دعم العملاء",
                desc: "الدعم والمساعدة على مدار الساعة"
            }
        },
        shipmentForm: {
            title: "إنشاء شحنة جديدة",
            senderDetails: "تفاصيل المرسل",
            senderName: "اسم المرسل",
            senderEmail: "بريد المرسل",
            senderPhone: "هاتف المرسل",
            senderAddress: "عنوان المرسل",
            recipientDetails: "تفاصيل المستقبل",
            recipientName: "اسم المستقبل",
            recipientEmail: "بريد المستقبل",
            recipientPhone: "هاتف المستقبل",
            recipientAddress: "عنوان المستقبل",
            shipmentDetails: "تفاصيل الشحنة",
            packageType: "نوع الطرد",
            weight: "الوزن (كجم)",
            dimensions: "الأبعاد (الطول×العرض×الارتفاع سم)",
            description: "الوصف",
            serviceType: "نوع الخدمة",
            deliveryDate: "تاريخ التسليم المتوقع",
            proofOfPackage: "إثبات الطرد (صورة)",
            dragDropFile: "اسحب الصورة هنا أو انقر للتحميل",
            acceptedFormats: "المقبول: JPG و PNG و PDF",
            submitButton: "إنشاء شحنة",
            resetButton: "إعادة تعيين",
            successMessage: "تم إنشاء الشحنة بنجاح!",
            trackingId: "معرف التتبع الخاص بك:"
        }
    }
};

// Language Manager Class
class LanguageManager {
    constructor() {
        this.currentLanguage = localStorage.getItem('language') || 'en';
        this.supportedLanguages = ['en', 'es', 'fr', 'de', 'zh', 'ar'];
        this.init();
    }
    
    init() {
        // Set HTML lang attribute
        document.documentElement.lang = this.currentLanguage;
        // Set text direction for RTL languages
        if (this.currentLanguage === 'ar') {
            document.documentElement.dir = 'rtl';
        }
    }
    
    setLanguage(lang) {
        if (this.supportedLanguages.includes(lang)) {
            this.currentLanguage = lang;
            localStorage.setItem('language', lang);
            document.documentElement.lang = lang;
            document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
            this.updatePageContent();
            window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
        }
    }
    
    getCurrentLanguage() {
        return this.currentLanguage;
    }
    
    getSupportedLanguages() {
        return this.supportedLanguages;
    }
    
    translate(key) {
        const keys = key.split('.');
        let value = translations[this.currentLanguage];
        
        for (let k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = value[k];
            } else {
                // Fallback to English if translation missing
                value = translations['en'];
                for (let fallbackKey of keys) {
                    if (value && typeof value === 'object' && fallbackKey in value) {
                        value = value[fallbackKey];
                    } else {
                        return key; // Return key if no translation found
                    }
                }
                break;
            }
        }
        
        return value || key;
    }
    
    t(key) {
        return this.translate(key);
    }
    
    updatePageContent() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.textContent = this.translate(key);
        });
        
        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.placeholder = this.translate(key);
        });
        
        // Update titles and labels
        document.querySelectorAll('[data-i18n-title]').forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            element.title = this.translate(key);
        });
    }
}

// Initialize Language Manager
const languageManager = new LanguageManager();