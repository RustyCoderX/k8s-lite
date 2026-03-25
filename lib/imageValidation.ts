/**
 * List of official Docker images allowed in the system
 * Only images from Docker's official library are permitted
 */
export const VERIFIED_OFFICIAL_IMAGES = [
  // Web Servers
  "nginx",
  "httpd",
  "caddy",
  
  // Databases
  "postgres",
  "mysql",
  "mariadb",
  "mongodb",
  "redis",
  "sqlite",
  
  // Programming Languages
  "python",
  "node",
  "ruby",
  "java",
  "golang",
  "php",
  "rust",
  "cpp",
  
  // Operating Systems
  "ubuntu",
  "debian",
  "alpine",
  "centos",
  "fedora",
  
  // Message Queues
  "rabbitmq",
  "kafka",
  
  // Caching
  "memcached",
  "varnish",
  
  // Monitoring
  "prometheus",
  "grafana",
  "elasticsearch",
  
  // DevOps
  "docker",
  "jenkins",
  "gitlab-ce",
  
  // Utilities
  "busybox",
  "curl",
  "git",
  "base",
] as const;

/**
 * Validate if a Docker image is from the official verified list
 */
export const isOfficialImage = (imageName: string): boolean => {
  const image = imageName.toLowerCase().split(":")[0].trim();
  return VERIFIED_OFFICIAL_IMAGES.includes(image as any);
};

/**
 * Get validation message for image
 */
export const getImageValidationMessage = (imageName: string): string | null => {
  if (!imageName.trim()) {
    return "Please enter a Docker image name";
  }

  if (!isOfficialImage(imageName)) {
    const suggestions = VERIFIED_OFFICIAL_IMAGES.slice(0, 5).join(", ");
    return `Only official images are allowed. Example: ${suggestions}...`;
  }

  return null;
};
