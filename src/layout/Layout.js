import React, {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";

import AppBar from "./AppBar";
import Footer from "./Footer";
import ConfirmDialog from "../components/common/ConfirmDialog";
import ProductCreateDialog from "../components/product/ProductCreateDialog";
import ProductDeleteDialog from "../components/product/ProductDeleteDialog";
import Snackbar from "../components/common/Snackbar";
import { COLOR_PRIMARY } from "../constants";
import SideDrawer from "./SideDrawer";
import { getShop } from "../store/actions";

export default function Layout(props) {
    const dispatch = useDispatch();
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);

    let cartCount = useSelector(state => state.CartReducer.products);
    if (cartCount.length > 0) {
        cartCount = cartCount.map((productInfo) => productInfo.product_count)
            .reduce((value1, value2) => value1 + value2, 0);
    } else {
        cartCount = 0;
    }

    const cartProps = { cartCount };
    const confirmDialogProps = useSelector(state =>state.ConfirmDialogReducer);
    const productCreateDialogProps = useSelector(state => state.ProductDialogReducer.create);
    const productDeleteDialogProps = useSelector(state => state.ProductDialogReducer.delete);

    useEffect(() => { dispatch(getShop()); }, [dispatch]);

    const styles = {
        mainDiv: {
            paddingTop: "3vh",
        },
    };

    return (
        <div className={"main_layout_container main_layout_container_" + selectedLang} >
            <AppBar appbarBackgroundColor={COLOR_PRIMARY}
                    appbarLinkColor="#ffffff"
                    cartCount={cartProps.cartCount}
            />

            <div className="mx-auto w-md-75 w-sm-100" style={styles.mainDiv}>
                <SideDrawer cartCount={cartProps.cartCount} />
                <div className="container-fluid">{props.children}</div>
            </div>

            <Footer />
            <Snackbar />

            <ConfirmDialog
                isVisible={confirmDialogProps.isVisible}
                title={confirmDialogProps.title}
                content={confirmDialogProps.content}
                onConfirm={confirmDialogProps.onConfirm}
                onCancel={confirmDialogProps.onCancel}
            />

            <ProductCreateDialog
                product={productCreateDialogProps.product}
                isVisible={productCreateDialogProps.isVisible}
                onConfirm={productCreateDialogProps.onConfirm}
                onCancel={productCreateDialogProps.onCancel}
            />

            <ProductDeleteDialog
                product={productDeleteDialogProps.product}
                isVisible={productDeleteDialogProps.isVisible}
                onConfirm={productDeleteDialogProps.onConfirm}
                onCancel={productDeleteDialogProps.onCancel}
            />
        </div>
    );
}
