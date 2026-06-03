export type ServiceType = "Cambio de pantalla" | "Cambio de batería" | "Reparación de carga" | "Diagnóstico";

export type ServiceRequestPayload = {
  name: string;
  phone: string;
  brand: string;
  model: string;
  description: string;
  services: ServiceType[];
};

export type ServiceRequestRecord = ServiceRequestPayload & {
  id: string;
  channel: "whatsapp";
  createdAt: string;
  status: "pendiente" | "en proceso" | "completado";
};
