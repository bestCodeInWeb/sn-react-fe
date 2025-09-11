import { PaperAirplaneIcon } from "@heroicons/react/24/solid";
import BaseButton from "../components/UI/BaseButton";
import { ChangeEvent, FormEvent, KeyboardEvent, useState } from "react";
import Textarea from "../components/UI/Textarea";

const DialogPage = () => {
  const [text, setText] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (text.trim()) {
      // Handle sending message logic here
      console.log('Message sent:', text);
      setText('');
    }
  };
  
  const handleTextareaChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value);
  };

  const handleTextareaKeyup = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit(event as unknown as FormEvent<HTMLFormElement>);
    }
  };

  return (
    <div className="flex flex-col justify-between flex-grow-1 p-4 border">
      <header className="mb-5">
        <p className="text-lg font-semibold text-center">NAME</p>
      </header>

      <div className="h-[calc(100vh-275px)] overflow-y-auto scrollbar-md mb-5">
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
        <div>MESSAGE</div>
      </div>

      <form onSubmit={handleSubmit} className="flex items-end gap-3">
        <Textarea
          rows={3}
          placeholder="Leave your message..."
          value={text}
          onChange={handleTextareaChange}
          onKeyUp={handleTextareaKeyup}
        />

        <BaseButton mode="primary" onClick={() => { }}>
          <PaperAirplaneIcon className="size-5 text-white" />
        </BaseButton>
      </form>
    </div>
  );
};

export default DialogPage;
