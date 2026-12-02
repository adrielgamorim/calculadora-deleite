import { useState, useRef } from "react";
import { RiMoreFill } from "react-icons/ri";
import { ActionsDialog } from "@components/ActionsDialog";
import * as S from "./Actions.styled";

type ActionProps = {
    handleEdit?: () => void | Promise<void>;
    handleDelete?: () => void | Promise<void>;
    handleDuplicate?: () => void;
    itemName?: string;
};

export function Actions({ handleEdit, handleDelete, handleDuplicate, itemName }: ActionProps) {
    const [isOpen, setIsOpen] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);
    // The dialog is positioned next to the button; kept in state (refs are not read during render)
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    function openDialog() {
        setAnchorEl(buttonRef.current);
        setIsOpen(true);
    }

    function closeDialog() {
        setIsOpen(false);
    }

    return (
        <>
            <S.ActionsCell>
                <S.ActionButton ref={buttonRef} onClick={openDialog} aria-label={itemName ? `Ações de ${itemName}` : "Ações"}>
                    <RiMoreFill size={24} />
                </S.ActionButton>
            </S.ActionsCell>

            <ActionsDialog
                isOpen={isOpen}
                onClose={closeDialog}
                // Focus the row's trigger first, so a modal opened next returns focus to it
                onEdit={() => { buttonRef.current?.focus(); void handleEdit?.(); }}
                onDelete={() => { buttonRef.current?.focus(); void handleDelete?.(); }}
                onDuplicate={handleDuplicate && (() => { buttonRef.current?.focus(); handleDuplicate(); })}
                itemName={itemName}
                anchorEl={anchorEl}
            />
        </>
    );
}