import React, { SetStateAction } from 'react';
import './Chat.css';
import { ICustomComponents, ICustomMessage, ICustomStyles } from '../../interfaces/IConfig';
import { IMessage } from '../../interfaces/IMessages';
interface IChatProps {
    setState: React.Dispatch<SetStateAction<any>>;
    widgetRegistry: any;
    messageParser: any;
    actionProvider: any;
    customComponents: ICustomComponents;
    botName: string;
    customStyles: ICustomStyles;
    headerText: string;
    customMessages: ICustomMessage;
    placeholderText: string;
    validator: (input: string) => Boolean;
    state: any;
    disableScrollToBottom: boolean;
    messageHistory: IMessage[] | string;
    parse?: (message: string) => void;
    actions?: object;
    messageContainerRef: React.MutableRefObject<HTMLDivElement>;
    textArea?: boolean;
}
declare const Chat: ({ state, setState, widgetRegistry, messageParser, parse, customComponents, actionProvider, botName, customStyles, headerText, customMessages, placeholderText, validator, disableScrollToBottom, messageHistory, actions, messageContainerRef, textArea, }: IChatProps) => JSX.Element;
export default Chat;
