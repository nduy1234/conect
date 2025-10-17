import { useState } from 'react';
import { Search, Plus, ArrowLeft, Send, Smile } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface MessagingScreenProps {
  user: { firstName: string };
}

type View = 'list' | 'chat' | 'compose';

export function MessagingScreen({ user }: MessagingScreenProps) {
  const [view, setView] = useState<View>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedChatId, setSelectedChatId] = useState<number | null>(null);
  const [selectedChatName, setSelectedChatName] = useState('');
  const [messageText, setMessageText] = useState('');

  const conversations = [
    {
      id: 1,
      name: 'Sarah Chen',
      startupName: 'TechFlow AI',
      lastMessage: 'Looking forward to our collaboration!',
      time: '2m ago',
      avatar: 'SC',
      unread: true
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      startupName: 'FinWave',
      lastMessage: "Thanks for the intro, let's connect",
      time: '15m ago',
      avatar: 'MR',
      unread: false
    },
    {
      id: 3,
      name: 'Emily Watson',
      startupName: 'GreenTech Solutions',
      lastMessage: 'I love your approach to sustainability',
      time: '1h ago',
      avatar: 'EW',
      unread: false
    },
    {
      id: 4,
      name: 'David Kim',
      startupName: 'HealthHub',
      lastMessage: 'Would love to discuss potential partnership',
      time: '3h ago',
      avatar: 'DK',
      unread: true
    },
    {
      id: 5,
      name: 'Jessica Lee',
      startupName: 'EduConnect',
      lastMessage: 'Great meeting you at the conference!',
      time: '1d ago',
      avatar: 'JL',
      unread: false
    },
  ];

  const filteredConversations = conversations.filter(conv =>
    searchQuery === '' ||
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.startupName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const messages = [
    {
      id: 1,
      senderId: 2,
      senderName: selectedChatName,
      content: 'Hey! I saw your profile and loved your startup idea.',
      time: '10:30 AM',
      isMine: false
    },
    {
      id: 2,
      senderId: 1,
      senderName: user.firstName,
      content: 'Thank you! I\'d love to learn more about your work too.',
      time: '10:32 AM',
      isMine: true
    },
    {
      id: 3,
      senderId: 2,
      senderName: selectedChatName,
      content: 'Looking forward to our collaboration!',
      time: '10:35 AM',
      isMine: false
    },
  ];

  const handleOpenChat = (id: number, name: string) => {
    setSelectedChatId(id);
    setSelectedChatName(name);
    setView('chat');
  };

  const handleSendMessage = () => {
    if (messageText.trim()) {
      setMessageText('');
    }
  };

  if (view === 'compose') {
    return (
      <div className="flex flex-col h-screen pb-20">
        <div className="p-4 glass-effect border-b border-border">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setView('list')}
              className="w-10 h-10 glass-effect rounded-xl flex items-center justify-center hover-elevate transition-all"
              data-testid="button-back-to-list"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <h1 className="text-xl font-bold text-foreground">New Message</h1>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <input
            type="text"
            placeholder="Search for people..."
            className="w-full px-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            data-testid="input-search-people"
          />

          {conversations.map((conv) => (
            <div
              key={conv.id}
              onClick={() => handleOpenChat(conv.id, conv.name)}
              className="flex items-center space-x-3 p-3 glass-effect rounded-xl hover-elevate cursor-pointer transition-all"
              data-testid={`contact-${conv.id}`}
            >
              <Avatar className="w-12 h-12 border-2 border-primary/20">
                <AvatarFallback className="bg-gradient-primary text-white font-bold">
                  {conv.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{conv.name}</h3>
                <p className="text-sm text-foreground-secondary">{conv.startupName}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (view === 'chat' && selectedChatId) {
    return (
      <div className="flex flex-col h-screen pb-20">
        <div className="p-4 glass-effect border-b border-border">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setView('list')}
              className="w-10 h-10 glass-effect rounded-xl flex items-center justify-center hover-elevate transition-all"
              data-testid="button-back"
            >
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <Avatar className="w-10 h-10 border-2 border-primary/20">
              <AvatarFallback className="bg-gradient-primary text-white font-bold">
                {selectedChatName[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-lg font-bold text-foreground">{selectedChatName}</h1>
              <p className="text-xs text-foreground-secondary">Active now</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isMine ? 'justify-end' : 'justify-start'}`}
              data-testid={`message-${message.id}`}
            >
              <div className={`max-w-[75%] ${message.isMine ? 'order-2' : 'order-1'}`}>
                <div className={`px-4 py-3 rounded-2xl ${
                  message.isMine
                    ? 'bg-gradient-primary text-white'
                    : 'glass-effect text-foreground'
                }`}>
                  <p className="text-sm">{message.content}</p>
                </div>
                <p className={`text-xs text-foreground-muted mt-1 ${
                  message.isMine ? 'text-right' : 'text-left'
                }`}>
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 glass-effect border-t border-border">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              data-testid="input-message"
            />
            <Button
              onClick={handleSendMessage}
              className="w-12 h-12 bg-gradient-primary rounded-xl hover:shadow-glow"
              size="icon"
              data-testid="button-send"
            >
              <Send className="w-5 h-5 text-white" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold gradient-text">Messages</h1>
        <button
          onClick={() => setView('compose')}
          className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow hover-elevate transition-all"
          data-testid="button-compose"
        >
          <Plus className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground-muted w-5 h-5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search conversations..."
          className="w-full pl-12 pr-4 py-3 glass-effect rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          data-testid="input-search"
        />
      </div>

      <div className="space-y-3">
        {filteredConversations.map((conv, index) => (
          <div
            key={conv.id}
            onClick={() => handleOpenChat(conv.id, conv.name)}
            className="flex items-center space-x-4 p-4 glass-effect rounded-2xl hover-elevate cursor-pointer transition-all animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
            data-testid={`conversation-${conv.id}`}
          >
            <div className="relative">
              <Avatar className="w-14 h-14 border-2 border-primary/20">
                <AvatarFallback className="bg-gradient-primary text-white font-bold">
                  {conv.avatar}
                </AvatarFallback>
              </Avatar>
              {conv.unread && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-info rounded-full border-2 border-background"></div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-foreground truncate">{conv.name}</h3>
                <span className="text-xs text-foreground-muted">{conv.time}</span>
              </div>
              <p className="text-sm text-foreground-secondary truncate">{conv.startupName}</p>
              <p className={`text-sm truncate ${
                conv.unread ? 'text-foreground font-medium' : 'text-foreground-muted'
              }`}>
                {conv.lastMessage}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
