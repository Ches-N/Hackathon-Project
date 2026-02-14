import { useState } from 'react';

function ChatPanel({ onSendMessage, loading }) {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMessage = message;
    setChatHistory(prev => [...prev, { role: 'user', content: userMessage }]);
    setMessage('');

    const response = await onSendMessage(userMessage);
    setChatHistory(prev => [...prev, { role: 'assistant', content: response }]);
  };

  const quickCommands = [
    "Reorganize my week",
    "Move math assignment to tomorrow",
    "I need 3 hours for biology before Thursday"
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <h2 className="text-xl font-bold mb-4">💬 AI Assistant</h2>

      <div className="mb-3">
        <div className="text-xs text-gray-600 mb-2">Quick commands:</div>
        <div className="flex flex-wrap gap-1">
          {quickCommands.map((cmd, idx) => (
            <button
              key={idx}
              onClick={() => setMessage(cmd)}
              className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      <div className="border rounded p-2 h-48 overflow-y-auto mb-3 bg-gray-50">
        {chatHistory.length === 0 ? (
          <div className="text-sm text-gray-500 text-center mt-8">
            Ask me to reorganize your schedule, move tasks, or add time!
          </div>
        ) : (
          <div className="space-y-2">
            {chatHistory.map((msg, idx) => (
              <div
                key={idx}
                className={`text-sm p-2 rounded ${
                  msg.role === 'user'
                    ? 'bg-blue-100 ml-4'
                    : 'bg-green-100 mr-4'
                }`}
              >
                <div className="font-semibold text-xs mb-1">
                  {msg.role === 'user' ? 'You' : 'AI'}
                </div>
                {msg.content}
              </div>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a command..."
          className="flex-1 p-2 border rounded"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !message.trim()}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? '...' : 'Send'}
        </button>
      </form>
    </div>
  );
}

export default ChatPanel;
