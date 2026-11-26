import type { Service } from "@/lib/types";

export const services: Service[] = [
  {
    id: 1,
    name: "packagemyapp-backend",
    repo_url: "https://github.com/acme/packagemyapp-backend",
    environment: "dev",
    current_version: "a1b2c3d",
  },
  {
    id: 2,
    name: "packagemyapp-frontend",
    repo_url: "https://github.com/acme/packagemyapp-frontend",
    environment: "dev",
    current_version: "f4e5d6c",
  },
  {
    id: 3,
    name: "packagemyapp-worker",
    repo_url: "https://github.com/acme/packagemyapp-worker",
    environment: "dev",
    current_version: null,
  },
];
