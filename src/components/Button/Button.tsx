import { Button as ChakraButton } from "@chakra-ui/react";

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
}

function Button({ children, onClick }: ButtonProps) {
  return (
    <ChakraButton
      onClick={onClick}
      bg="red.500"
      color="white"
      border="1px solid"
      borderColor="white"
      p={3}
      borderRadius="md"
      _hover={{ bg: "red.600" }}
    >
      {children}
    </ChakraButton>
  );
}

export default Button;
