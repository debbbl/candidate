import React, { useState, useRef, useEffect } from "react";
import {
  Container,
  Paper,
  Box,
  TextField,
  IconButton,
  Typography,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Chip,
  Card,
  CardContent,
} from "@mui/material";
import {
  Send as SendIcon,
  SmartToy as BotIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import api from "../api/supabase";

// Add CSS for blinking cursor animation
const styles = `
  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: string;
}

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your HR assistant. How can I help you today? You can ask me about your application status, company benefits, onboarding process, or any other questions you might have.",
      sender: "bot",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [currentTypingMessage, setCurrentTypingMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingIntervalRef = useRef<number | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentTypingMessage]);

  // Cleanup typing interval on unmount
  useEffect(() => {
    return () => {
      if (typingIntervalRef.current) {
        window.clearInterval(typingIntervalRef.current);
      }
    };
  }, []);

  const typeMessage = (fullMessage: string, messageId: number) => {
    setIsTyping(true);
    setCurrentTypingMessage("");
    
    const words = fullMessage.split(' ');
    let currentWordIndex = 0;
    let currentText = "";

    typingIntervalRef.current = window.setInterval(() => {
      if (currentWordIndex < words.length) {
        currentText += (currentWordIndex === 0 ? "" : " ") + words[currentWordIndex];
        setCurrentTypingMessage(currentText);
        currentWordIndex++;
      } else {
        // Typing complete
        if (typingIntervalRef.current) {
          window.clearInterval(typingIntervalRef.current);
        }
        setIsTyping(false);
        setCurrentTypingMessage("");
        
        const finalBotMessage: Message = {
          id: messageId,
          text: fullMessage,
          sender: "bot",
          timestamp: new Date().toLocaleTimeString(),
        };
        
        setMessages((prev) => [...prev, finalBotMessage]);
      }
    }, 150); // Adjust speed here (milliseconds between words)
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading || isTyping) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const userInput = inputMessage;
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await api.post("/chatbot", { message: userInput });
      setIsLoading(false);
      
      // Start typing animation
      typeMessage(response.data.answer, Date.now() + 1);
      
    } catch (error) {
      setIsLoading(false);
      
      // Type error message
      typeMessage(
        "I'm sorry, I'm having trouble connecting right now. Please try again later or contact HR directly at hr@company.com.",
        Date.now() + 1
      );
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickQuestions = [
    "What's my application status?",
    "Tell me about company benefits",
    "How do I schedule an interview?",
    "What's next in my onboarding?",
    "Help with technical interview prep",
  ];

  const handleQuickQuestion = (question: string) => {
    setInputMessage(question);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        HR Assistant Chat
      </Typography>
      
      {/* Quick Questions */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Quick Questions
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {quickQuestions.map((question, index) => (
              <Chip
                key={index}
                label={question}
                onClick={() => handleQuickQuestion(question)}
                variant="outlined"
                sx={{ cursor: "pointer" }}
              />
            ))}
          </Box>
        </CardContent>
      </Card>

      {/* Chat Container */}
      <Paper elevation={3} sx={{ height: 500, display: "flex", flexDirection: "column" }}>
        {/* Messages Area */}
        <Box sx={{ flex: 1, overflow: "auto", p: 2 }}>
          <List>
            {messages.map((message) => (
              <ListItem
                key={message.id}
                sx={{
                  flexDirection: message.sender === "user" ? "row-reverse" : "row",
                  alignItems: "flex-start",
                }}
              >
                <ListItemAvatar sx={{ mt: 1 }}>
                  <Avatar
                    sx={{
                      bgcolor: message.sender === "user" ? "primary.main" : "secondary.main",
                      ml: message.sender === "user" ? 1 : 0,
                      mr: message.sender === "user" ? 0 : 1,
                    }}
                  >
                    {message.sender === "user" ? <PersonIcon /> : <BotIcon />}
                  </Avatar>
                </ListItemAvatar>
                <Box
                  sx={{
                    maxWidth: "70%",
                    bgcolor: message.sender === "user" ? "primary.light" : "grey.100",
                    borderRadius: 2,
                    p: 2,
                    ml: message.sender === "user" ? 0 : 1,
                    mr: message.sender === "user" ? 1 : 0,
                  }}
                >
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      whiteSpace: "pre-line",
                      lineHeight: 1.6,
                      '& p': { margin: 0 },
                      wordBreak: 'break-word'
                    }}
                  >
                    {message.text}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                    {message.timestamp}
                  </Typography>
                </Box>
              </ListItem>
            ))}
            {(isLoading || isTyping) && (
              <ListItem>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: "secondary.main" }}>
                    <BotIcon />
                  </Avatar>
                </ListItemAvatar>
                <Box sx={{ bgcolor: "grey.100", borderRadius: 2, p: 2, ml: 1 }}>
                  {isLoading ? (
                    <Typography variant="body1"> Wait a moment...</Typography>
                  ) : (
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        whiteSpace: "pre-line",
                        lineHeight: 1.6,
                        minHeight: "1.2em"
                      }}
                    >
                      {currentTypingMessage}
                      <span 
                        style={{
                          animation: "blink 1s infinite",
                          marginLeft: "2px"
                        }}
                      >
                        |
                      </span>
                    </Typography>
                  )}
                </Box>
              </ListItem>
            )}
          </List>
          <div ref={messagesEndRef} />
        </Box>

        {/* Input Area */}
        <Box sx={{ p: 2, borderTop: "1px solid #e0e0e0" }}>
          <Box sx={{ display: "flex", gap: 1 }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Type your message here..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              multiline
              maxRows={3}
              disabled={isLoading}
            />
            <IconButton
              color="primary"
              onClick={sendMessage}
              disabled={!inputMessage.trim() || isLoading || isTyping}
              sx={{ alignSelf: "flex-end" }}
            >
              <SendIcon />
            </IconButton>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default Chatbot;
