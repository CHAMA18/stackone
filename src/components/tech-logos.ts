export type TechLogo = {
  file: string;
  /** Native aspect ratio of the mark, read from its own viewBox. */
  aspect: number;
  /** Shared optical height so every mark carries the same visual weight. */
  height: number;
  width: number;
};

/**
 * Official brand marks for the technology stack, keyed by display name.
 * Prefers each brand's icon-only variant; widths come from the mark's own
 * aspect ratio at a shared 16px optical height.
 */
export const TECH_LOGOS: Record<string, TechLogo> = {
  "Apache Spark": { file: "/logos/tech/apache-spark.svg", aspect: 1.925, height: 16, width: 31 },
  "AWS": { file: "/logos/tech/aws.svg", aspect: 1.673, height: 16, width: 27 },
  "Docker": { file: "/logos/tech/docker.svg", aspect: 1.384, height: 16, width: 22 },
  "Framer Motion": { file: "/logos/tech/framer.svg", aspect: 0.667, height: 16, width: 11 },
  "Go": { file: "/logos/tech/go.svg", aspect: 2.667, height: 16, width: 43 },
  "GraphQL": { file: "/logos/tech/graphql.svg", aspect: 0.889, height: 16, width: 14 },
  "gRPC": { file: "/logos/tech/grpc.svg", aspect: 2.462, height: 16, width: 39 },
  "Kafka": { file: "/logos/tech/kafka.svg", aspect: 0.62, height: 16, width: 10 },
  "Kubernetes": { file: "/logos/tech/kubernetes.svg", aspect: 1.028, height: 16, width: 16 },
  "LangChain": { file: "/logos/tech/langchain.svg", aspect: 1, height: 16, width: 16 },
  "MLflow": { file: "/logos/tech/mlflow.svg", aspect: 1, height: 16, width: 16 },
  "Next.js": { file: "/logos/tech/nextjs.svg", aspect: 1, height: 16, width: 16 },
  "Node.js": { file: "/logos/tech/nodejs.svg", aspect: 0.886, height: 16, width: 14 },
  "Pinecone": { file: "/logos/tech/pinecone.svg", aspect: 0.889, height: 16, width: 14 },
  "PostgreSQL": { file: "/logos/tech/postgresql.svg", aspect: 0.97, height: 16, width: 16 },
  "Python": { file: "/logos/tech/python.svg", aspect: 1.004, height: 16, width: 16 },
  "PyTorch": { file: "/logos/tech/pytorch.svg", aspect: 0.826, height: 16, width: 13 },
  "React": { file: "/logos/tech/react.svg", aspect: 1.123, height: 16, width: 18 },
  "Redis": { file: "/logos/tech/redis.svg", aspect: 1.164, height: 16, width: 19 },
  "Rust": { file: "/logos/tech/rust.svg", aspect: 1, height: 16, width: 16 },
  "Tailwind CSS": { file: "/logos/tech/tailwindcss.svg", aspect: 1.662, height: 16, width: 27 },
  "Terraform": { file: "/logos/tech/terraform.svg", aspect: 0.88, height: 16, width: 14 },
  "Three.js": { file: "/logos/tech/threejs.svg", aspect: 0.988, height: 16, width: 16 },
  "TypeScript": { file: "/logos/tech/typescript.svg", aspect: 1, height: 16, width: 16 },
};
