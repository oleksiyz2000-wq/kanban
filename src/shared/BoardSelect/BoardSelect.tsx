import './BoardSelect.css'

import { List } from "lucide-react";

interface BoardSelectProps {
    label: string;
    secondary?: boolean;
}

export default function BoardSelect({ label, secondary}: BoardSelectProps) {
    return (
            <div className={`board-select ${secondary ? 'board-select__secondary' : ''}`}>
                <List/>
                <span className="select-label">{label}</span>
            </div>
    )
}