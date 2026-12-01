import { useMemo } from "react";
import styled, { css } from "styled-components";
import { RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";
import type { Order } from "@models/Order";
import { Button } from "@components/atoms/Button";
import { STATUS_LABELS, orderTotals } from "@domain/orders";
import { formatPrice } from "@domain/pricing";
import { monthGrid, ordersByDay } from "@domain/salesStats";

const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${props => props.theme.spacing.sm};
  margin-bottom: ${props => props.theme.spacing.sm};

  h2 { margin: 0; font-size: ${props => props.theme.typography.fontSize.lg}; }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
`;

/** Keeps the 7-column CSS grid while exposing ARIA rows */
const Row = styled.div`
  display: contents;
`;

const Weekday = styled.div`
  text-align: center;
  font-weight: 600;
  font-size: ${props => props.theme.typography.fontSize.sm};
`;

const Day = styled.div<{ $outside: boolean; $today: boolean }>`
  min-height: 96px;
  padding: 4px;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 6px;
  background: ${props => props.theme.colors.surface};
  opacity: ${props => (props.$outside ? 0.45 : 1)};
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: hidden;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.colors.primary};
    outline-offset: 1px;
  }
  ${props => props.$today && css`
    border-color: ${props.theme.colors.primary};
    box-shadow: inset 0 0 0 1px ${props.theme.colors.primary};
  `}

  @media (max-width: 600px) {
    min-height: 64px;
  }
`;

const DayNumber = styled.span`
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: 600;
`;

const Chip = styled.button<{ $status: Order["status"]; $paid: boolean }>`
  all: unset;
  display: block;
  padding: 1px 4px;
  border-radius: 4px;
  font-size: ${props => props.theme.typography.fontSize.xs};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  background: ${props =>
    props.$status === "delivered" ? props.theme.colors.successLight
    : props.$status === "cancelled" ? props.theme.colors.border
    : props.theme.colors.primaryLight};
  color: ${props => props.theme.colors.textPrimary};
  text-decoration: ${props => (props.$status === "cancelled" ? "line-through" : "none")};
  border-left: 3px solid ${props => (props.$paid ? props.theme.colors.success : props.theme.colors.warning)};

  &:focus-visible {
    outline: 2px solid ${props => props.theme.colors.primary};
  }
`;

interface OrdersCalendarProps {
  orders: Order[];
  /** Month shown, as YYYY-MM */
  month: string;
  today: string;
  onMonthChange: (month: string) => void;
  onSelectOrder: (order: Order) => void;
  /** Clicking an empty area of a day */
  onSelectDay: (date: string) => void;
}

function shiftMonth(month: string, delta: number): string {
  const [y, m] = month.split("-").map(Number);
  const date = new Date(y, m - 1 + delta, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

/** Monthly calendar of orders by due date. Left border: green = paid, yellow = to receive. */
export function OrdersCalendar({ orders, month, today, onMonthChange, onSelectOrder, onSelectDay }: OrdersCalendarProps) {
  const [year, monthNumber] = month.split("-").map(Number);
  const weeks = useMemo(() => monthGrid(year, monthNumber), [year, monthNumber]);
  const byDay = useMemo(() => ordersByDay(orders), [orders]);

  return (
    <section aria-label="Calendário de pedidos">
      <Toolbar>
        <Button variant="ghost" aria-label="Mês anterior" onClick={() => onMonthChange(shiftMonth(month, -1))}>
          <RiArrowLeftSLine size={20} />
        </Button>
        <h2>{MONTHS[monthNumber - 1]} de {year}</h2>
        <div>
          <Button variant="ghost" onClick={() => onMonthChange(today.slice(0, 7))}>Hoje</Button>
          <Button variant="ghost" aria-label="Próximo mês" onClick={() => onMonthChange(shiftMonth(month, 1))}>
            <RiArrowRightSLine size={20} />
          </Button>
        </div>
      </Toolbar>

      <Grid role="grid">
        <Row role="row">
          {WEEKDAYS.map(day => <Weekday key={day} role="columnheader">{day}</Weekday>)}
        </Row>
        {weeks.map(week => (
          <Row role="row" key={week[0]}>
        {week.map(date => {
          const dayOrders = byDay.get(date) ?? [];
          const day = Number(date.slice(8, 10));
          return (
            <Day
              key={date}
              role="gridcell"
              tabIndex={0}
              aria-label={`${String(day).padStart(2, "0")}/${date.slice(5, 7)}: ${dayOrders.length} ${dayOrders.length === 1 ? "pedido" : "pedidos"}`}
              $outside={!date.startsWith(month)}
              $today={date === today}
              onClick={() => onSelectDay(date)}
              onKeyDown={e => {
                // Enter/Space on the day itself (not on an order inside it) creates an order
                if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  onSelectDay(date);
                }
              }}
            >
              <DayNumber>{day}</DayNumber>
              {dayOrders.map(order => (
                <Chip
                  key={order.id}
                  type="button"
                  $status={order.status}
                  $paid={order.paid}
                  title={`${order.dueTime ? `${order.dueTime} · ` : ""}${order.name} · R$ ${formatPrice(orderTotals(order).total)} · ${STATUS_LABELS[order.status]}${order.paid ? " · pago" : " · a receber"}`}
                  onClick={e => { e.stopPropagation(); onSelectOrder(order); }}
                >
                  {order.dueTime ? `${order.dueTime} ` : ""}{order.name}
                </Chip>
              ))}
            </Day>
          );
        })}
          </Row>
        ))}
      </Grid>
    </section>
  );
}
