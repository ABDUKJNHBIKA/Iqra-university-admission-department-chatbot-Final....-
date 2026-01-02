
import React from 'react';
import { Message } from '../types';
import { UserIcon, BotIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  const formatText = (text: string) => {
    return text.split('\n').map((line, index) => (
      <React.Fragment key={index}>
        {line}
        <br />
      </React.Fragment>
    ));
  };
  
  if (isUser) {
    return (
      <div className="flex items-start justify-end space-x-4">
        <div className="bg-blue-600 rounded-lg p-3 max-w-lg text-right">
          <p className="text-white">{formatText(message.text)}</p>
        </div>
        <div className="p-2 bg-gray-600 rounded-full flex-shrink-0">
          <UserIcon />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start space-x-4">
      <div className="p-2 bg-blue-600 rounded-full flex-shrink-0">
        <BotIcon />
      </div>
      <div className="bg-gray-700 rounded-lg p-3 max-w-lg">
        <p className="text-gray-200">{formatText(message.text)}</p>
      </div>
    </div>
  );
};
