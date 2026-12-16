import { Modal, type ModalRef } from "@/shared/components";
import React, { Component, ComponentType, useRef } from "react";
import SearchView from "../(pages)/search/(page)/search.view";

type Props = {
   asModal?: boolean;
   Trigger?: ComponentType<{ toggle: (param: boolean) => void }>;
};

export default function SearchBar({ asModal, Trigger }: Props) {
   const modalRef = useRef<ModalRef>(null);
   if (!asModal) {
      return <SearchView />;
   }
   return (
      <>
         {Trigger && <Trigger toggle={() => modalRef.current?.setIsOpen(true)} />}
         <Modal ref={modalRef} size="xl" placement="top" className="bg-transparent">
            <div className="w-full py-10 px-3">
               <SearchView onClose={() => modalRef.current?.setIsOpen(false)} />
            </div>
         </Modal>
      </>
   );
}
