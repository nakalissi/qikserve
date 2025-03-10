import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import { CartProps } from "../../../interfaces/types.interface";
import { RootState } from "../../../redux/store";
import Button from "@mui/material/Button";
import DialogContent from "@mui/material/DialogContent";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import CloseButton from "../../atoms/CloseButton";
import Cart from "../Cart";

const CartWrapper: React.FC = () => {
  const [isOpenCart, setOpenCart] = useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const cartItems: CartProps[] = useSelector(
    (state: RootState) => state.cart.items
  );

  const handleOpenCart = () => {
    setOpenCart(true);
  };

  const handleCloseCart = () => {
    setOpenCart(false);
  };

  useEffect(() => {
    if (!fullScreen) {
      handleCloseCart();
    }
  }, [fullScreen]);

  return (
    <>
      <Card
        sx={{
          display: { xs: "none", md: "block" },
          boxShadow: "0 0 6px rgba(0, 0, 0, 0.1)",
          mb: 4,
        }}
      >
        <CardHeader
          title="Carrinho"
          sx={{ backgroundColor: "background.paper" }}
        ></CardHeader>
        <Cart />
      </Card>
      <Dialog open={isOpenCart} fullScreen={fullScreen}>
        <DialogTitle
          sx={{
            textAlign: "center",
            borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
          }}
        >
          Basket
        </DialogTitle>
        <CloseButton handleClose={handleCloseCart} />
        <DialogContent sx={{ p: 2 }}>
          <Cart />
        </DialogContent>
      </Dialog>
      <Button
        color="primary"
        variant="contained"
        sx={{
          borderRadius: 6,
          display: { xs: "block", md: "none" },
        }}
        fullWidth
        onClick={handleOpenCart}
      >
        Your basket • {cartItems.length} item
      </Button>
    </>
  );
};

export default CartWrapper;
