/**
 * Interface defining the structure for a single portfolio project.
 * This ensures data consistency and provides type-checking when imported.
 */
export interface IProject {
    id: string;
    name: string;
    desc1: string; // Brief, one-sentence summary
    desc2: string; // Medium-length summary
    long_desc: string; // Detailed narrative (often used in modal/full page view)
    problems_faced: string[];
    solutions: string[];
    concepts_used: string[];
    tools_used: string[];
    images: {
        url: string;
        caption: string;
    }[];
}

/**
 * Array containing all the project data for the portfolio.
 */
export const PROJECTS_DATA: IProject[] = [
    {
        id: "ecomm-001",
        name: "E-Commerce Microservices Platform",
        desc1: "A highly scalable, full-stack e-commerce application built using a microservices architecture.",
        desc2: "This project involved creating a robust platform for online retail, featuring services for user authentication, product catalog management, shopping cart functionality, and payment processing. It was designed for high availability and easy scaling.",
        long_desc: "The primary challenge was ensuring transactional consistency across different, decoupled services (Inventory, Orders, Payments). We implemented the **Saga pattern** using Apache Kafka for inter-service communication to maintain data integrity during complex multi-step transactions, like placing an order. This approach drastically reduced coupling and improved deployment flexibility, allowing independent team scaling.",
        problems_faced: [
            "Maintaining transactional consistency across decoupled services (Inventory & Orders).",
            "Handling real-time inventory updates under high load with a consistent cache.",
            "Ensuring rapid deployment and non-disruptive rollback capabilities."
        ],
        solutions: [
            "Implemented the Saga design pattern with Apache Kafka for asynchronous, distributed transactions.",
            "Utilized a Redis caching layer for quick access to volatile product inventory data.",
            "Containerized services with Docker and orchestrated deployment using Kubernetes (K8s) on AWS EKS."
        ],
        concepts_used: [
            "Microservices Architecture",
            "Domain-Driven Design (DDD)",
            "Event Sourcing (Kafka)",
            "Containerization & Orchestration",
            "RESTful APIs"
        ],
        tools_used: [
            "React/TypeScript (Frontend)",
            "Node.js/Express (API Gateway)",
            "Python/Django (Product & Inventory Service)",
            "PostgreSQL, Redis",
            "Docker, Kubernetes, AWS EKS",
            "Apache Kafka"
        ],
        images: [
            {
                url: "/images/ecomm/home_dashboard.png",
                caption: "Project Dashboard Overview"
            },
            {
                url: "/images/ecomm/architecture_diagram.jpg",
                caption: "Microservices Architecture Diagram"
            }
        ]
    },
    {
        id: "data-vis-002",
        name: "Real-Time Stock Market Data Visualizer",
        desc1: "A responsive web application for visualizing live stock market data with interactive charts.",
        desc2: "This project focused on creating a performant front-end dashboard capable of rendering thousands of data points and updating charts in real-time, pulling data from a WebSocket API source.",
        long_desc: "The critical requirement for this project was performance. Standard charting libraries struggled with the volume and update frequency of the real-time financial data. We optimized rendering by using a lightweight canvas-based charting library and implemented client-side data throttling and debouncing to ensure a smooth user experience without crashing the browser's render thread.",
        problems_faced: [
            "Slow rendering and jankiness when updating complex charts with high-frequency data.",
            "Handling WebSocket connections gracefully to prevent dropped packets.",
            "Designing an intuitive interface for filtering and comparing multiple stocks."
        ],
        solutions: [
            "Used a custom canvas-based charting library (like D3.js or Chart.js) for optimized drawing performance.",
            "Implemented connection recovery logic and heartbeat pings for the WebSocket client.",
            "Designed a clean side-panel interface with searchable dropdowns for easy stock selection."
        ],
        concepts_used: [
            "Data Visualization",
            "Real-Time Data Streaming (WebSockets)",
            "Performance Optimization (Throttling/Debouncing)",
            "Responsive Web Design",
            "Single Page Application (SPA)"
        ],
        tools_used: [
            "Vue.js/TypeScript (Frontend)",
            "D3.js / Chart.js (Visualization)",
            "Tailwind CSS",
            "Node.js (for proxy WebSocket server)",
            "WSS/WebSockets API"
        ],
        images: [
            {
                url: "/images/stock-vis/chart_view.png",
                caption: "Main chart analysis screen"
            },
            {
                url: "/images/stock-vis/mobile_view.png",
                caption: "Mobile responsive layout"
            }
        ]
    }
];
