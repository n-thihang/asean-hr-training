import { Button, Modal } from "antd";
import Image from "next/image";

interface ConfirmDeleteModalProps {
  show: boolean;
  onClose: () => void;
  onDelete: () => Promise<void>;
  text?: string;
}

export function ConfirmDeleteModal({ show, onClose, onDelete, text }: ConfirmDeleteModalProps) {
  return (
    <Modal closable={false} footer={[,]} open={show} centered>
      <div className='flex flex-col items-center'>
        <div>
          <Image src='/assets/icon/warning.svg' width={55} height={55} alt='warning-icon' />
        </div>
        <h5 className='text-center text-black/90 text-[26px] font-semibold my-[9.5px]'>DELETE</h5>
        <p className='text-center text-black/90 text-[15px] font-light mb-4'>
          Are you sure you want to delete this {text}?
          <br />
          This action cannot be undone
        </p>
        <div className='flex justify-center gap-[28px]'>
          <Button
            type='primary'
            onClick={onClose}
            className='!px-[13px] !py-[9px] !bg-[#f1f0f0] !rounded-md !text-black/90 !text-sm'
          >
            Cancel
          </Button>
          <Button
            type='primary'
            onClick={onDelete}
            className='!px-[13px] !py-[9px] !bg-red-light !rounded-md !text-white/90 !text-sm'
          >
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
}
