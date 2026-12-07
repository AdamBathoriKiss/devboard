import { useNavigate } from "react-router";
import { useAppDispatch } from "../store/hooks";
import { deleteTicket } from "../store/ticketSlice";
import type { Ticket } from "../types/ticket";

export default function useTicketDelete(id: Ticket["id"]) {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const deleteTicketById = () => {
		dispatch(deleteTicket(id))
			.unwrap()
			.then(() => navigate("/"))
			.catch((err) => alert(err.message));
	};

	return { deleteTicketById };
}
