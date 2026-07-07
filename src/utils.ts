/**
 * Formats and generates a WhatsApp URL for booking/enquiry.
 */
export const WHATSAPP_NUMBER = "2348107837959";

export function getGeneralWhatsAppUrl(): string {
  const message = "Hello Eko Luxury Rides & Service Apartments. I would like to make an enquiry about your services.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getVehicleBookingWhatsAppUrl(vehicleName: string, category: string): string {
  const message = `Hello Eko Luxury Rides & Service Apartments,\n\nI would like to rent a vehicle:\n- Vehicle: ${vehicleName}\n- Category: ${category}\n\nPlease let me know the availability and rental procedure.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getApartmentBookingWhatsAppUrl(apartmentName: string, type: string): string {
  const message = `Hello Eko Luxury Rides & Service Apartments,\n\nI would like to book an apartment:\n- Apartment: ${apartmentName}\n- Type: ${type}\n\nPlease share the availability and booking requirements.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

interface FormBookingData {
  fullName: string;
  phone: string;
  email: string;
  serviceNeeded: string;
  pickupLocation?: string;
  pickupDate?: string;
  returnDate?: string;
  apartmentCheckIn?: string;
  apartmentCheckOut?: string;
  additionalMessage?: string;
}

export function generateFormWhatsAppUrl(data: FormBookingData): string {
  let message = `Hello Eko Luxury Rides & Service Apartments,\n\nI would like to make a booking.\n\n`;
  message += `Name: ${data.fullName}\n`;
  message += `Phone: ${data.phone}\n`;
  message += `Email: ${data.email}\n`;
  message += `Service: ${data.serviceNeeded}\n`;
  
  if (data.pickupLocation) {
    message += `Pickup Location: ${data.pickupLocation}\n`;
  }
  if (data.pickupDate) {
    message += `Pickup Date: ${data.pickupDate}\n`;
  }
  if (data.returnDate) {
    message += `Return Date: ${data.returnDate}\n`;
  }
  if (data.apartmentCheckIn) {
    message += `Apartment Check-in: ${data.apartmentCheckIn}\n`;
  }
  if (data.apartmentCheckOut) {
    message += `Apartment Check-out: ${data.apartmentCheckOut}\n`;
  }
  if (data.additionalMessage) {
    message += `Additional Message: ${data.additionalMessage}\n`;
  }
  
  message += `\nPlease get back to me.`;
  
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
