import { Modal, ModalContent, ModalBody, ModalHeader, ModalFooter } from "@heroui/modal";
import { Button } from "@heroui/button";

export const CancelModal = ({ isOpen, onOpenChange, onConfirm }: { isOpen: boolean; onOpenChange: () => void, onConfirm: () => void }) => {

    const handleConfirm = (onClose: () => void) => {
        onConfirm();
        onClose();
    }

    return (
        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-1">Cancel</ModalHeader>
                        <ModalBody>
                            <p className="text-sm text-default-500">
                                Some changes will be lost. Are you sure you want to leave?
                            </p>

                        </ModalBody>
                        <ModalFooter>
                            <Button color="danger" variant="light" onPress={onClose}>
                                No
                            </Button>
                            <Button className="bg-amber-500 text-white" onPress={() => handleConfirm(onClose)}>
                                Yes, I'm sure
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
}