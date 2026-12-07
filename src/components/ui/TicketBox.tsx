import type React from "react";
import { useNavigate } from "react-router";
import type { Ticket } from "../../types/ticket";
import { Formatter } from "../../handlers/dateFormatter";
import Button from "../shared/Button";
import useTicketDelete from "../../hooks/useTicketDelete";

type TicketBoxProps = { ticket: Ticket };

export default function TicketBox({ ticket }: TicketBoxProps): React.JSX.Element {
	const ticketId = ticket.id;
	const {deleteTicketById} = useTicketDelete(ticketId);
	const navigate = useNavigate();

	return (
		<div className="card" onClick={() => navigate(`/ticket/${ticket.id}`)}>
			<div className="card-details">
				<p>{ticket.id}</p>
				<p>{ticket.priority}</p>
			</div>
			<div className="card-details">
				<p>{ticket.title}</p>
			</div>
			<div className="card-details">
				<p>{ticket.updatedAt && Formatter.dateFormatter(ticket.updatedAt)}</p>
				{ticket.gitHubIssueNumber && <p># {ticket.gitHubIssueNumber}</p>}
				<Button label="Törlés" onClick={(e) => { e.stopPropagation(), deleteTicketById() }} />
			</div>
			
		</div>
	);
}
