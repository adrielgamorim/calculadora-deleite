import styled from "styled-components";
import { FaWhatsapp } from "react-icons/fa";
import { formatPhone, whatsappLink } from "@domain/whatsapp";

const Link = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
  color: #1da851;
  text-decoration: none;
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
  }
`;

interface WhatsAppLinkProps {
  phone?: string;
  /** Used in the accessible label */
  name?: string;
  /** Pre-filled message */
  message?: string;
  /** Show the formatted number next to the icon */
  showNumber?: boolean;
}

/** WhatsApp icon that opens a chat with the number; renders the plain number (or nothing) when it is not valid. */
export function WhatsAppLink({ phone, name, message, showNumber = false }: WhatsAppLinkProps) {
  const href = whatsappLink(phone, message);
  if (!href) return showNumber && phone ? <span>{phone}</span> : null;

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir conversa no WhatsApp${name ? ` com ${name}` : ""}`}
      title="Abrir conversa no WhatsApp"
      onClick={e => e.stopPropagation()}
    >
      <FaWhatsapp size={18} aria-hidden />
      {showNumber && formatPhone(phone)}
    </Link>
  );
}
