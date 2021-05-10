import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Badge, Button, IconButton, MenuItem, Tooltip, } from "@material-ui/core";
import PersonIcon from "@material-ui/icons/Person";
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import ShoppingCartOutlinedIcon from "@material-ui/icons/ShoppingCartOutlined";

import { attemptClientLogout } from "../store/actions";
import { APPBAR_LOGOUT_BUTTON_BG_COLOR, APPBAR_LOGOUT_BUTTON_COLOR, } from "../constants";
import BackToTop from "../components/common/BackToTop";
import I18nSelect from "../components/common/I18nSelect";
import Translate from "../components/common/Translate";
import {Instagram as InstagramIcon} from "@material-ui/icons";

export default function AppBar(props) {
	const dispatch = useDispatch();
	const authClient = useSelector((state) => state.AuthReducer.authClient);
	const clientIsAuthenticated = !!localStorage.getItem("client_access_token") && !!authClient.id;

	const styles = {
		menuItem: { textDecoration: "none", fontWeight: 500, fontSize: "1.25rem" },
	};
	if (props.appbarLinkColor) {
		styles.menuItem.color = props.appbarLinkColor;
	}

	let logoutButton = "";
	if (clientIsAuthenticated) {
		logoutButton = (
			<MenuItem className="mx-1 menu-item">
				<IconButton
					variant="contained"
					onClick={() => dispatch(attemptClientLogout())}
				>
					<ExitToAppIcon />
				</IconButton>
			</MenuItem>
		);
	}

	return (
		<BackToTop appbarBackgroundColor={props.appbarBackgroundColor}>
			<MenuItem className="mx-1">
				<Link to="/" style={styles.menuItem}>
					<img width="50px" height="50px" src="/img/ghost1.svg" alt="logo" />
				</Link>
			</MenuItem>

			<MenuItem className="ml-auto menu-item">
				<Tooltip
					title={
						<Translate
							value={clientIsAuthenticated ? "common:profile" : "common:login"}
						/>
					}
				>
					<IconButton
						to={clientIsAuthenticated ? "/profile" : "/login"}
						component={Link}
					>
						<PersonIcon />
					</IconButton>
				</Tooltip>
			</MenuItem>

			<MenuItem className="menu-item">
				<I18nSelect />
			</MenuItem>

			{logoutButton}

			<MenuItem className="menu-item">
				<IconButton aria-label="cart" component={Link} to="/cart">
					<ShoppingCartOutlinedIcon />
					{!props.cartCount ? (
						""
					) : (
						<Badge
							badgeContent={props.cartCount}
							color="secondary"
							style={{ left: "3px" }}
						/>
					)}
				</IconButton>
			</MenuItem>
		</BackToTop>
	);
}
