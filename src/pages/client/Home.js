import React from "react";
import { connect, useSelector } from "react-redux";
import Grow from "@material-ui/core/Grow/Grow";

import { fetchCategories } from "../../store/actions";
import Loader from "../../components/common/Loader";
import CategoryCardList from "../../components/category/CategoryCardList";
import { Typography } from "@material-ui/core";
import Translate from "../../components/common/Translate";
import { BOX_SHADOW_CSS_RULE } from "../../constants";

class Home extends React.Component {
	componentDidMount() {
		this.props.fetchCategories({ orderBy: 'order', orderDirection: 'asc' });
	}

	render() {

		const flexRowClassName   = 'flex-row' + (this.props.selectedLangWriteFrom === 'right' ? '-reverse' : '');
		const paragraphClassName = 'my-3 d-flex ' + flexRowClassName;
		let render = [];

		if (this.props.categoriesAreLoading) {
			render = <Loader />;
		} else if (
			! this.props.categoriesAreLoading &&
			this.props.categories.length === 0
		) {
render = "no data"; // TODO: implement
		} else {
			render = <CategoryCardList categories={this.props.categories} />;
		}
		return (
			<div className="text-center">
				<div className={'mb-2 p-3 mx-2 text-justify bg-white border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
					<div className="mb-2 d-flex justify-content-center">
						<Typography className="d-flex align-items-center text-center" variant="h3" component="h1" color="primary" >
							Ghostchef
						</Typography>
					</div>
					<Typography component="p" variant="body1" color="textPrimary" className={paragraphClassName} >
						<Translate value="about:page_content:1" />
					</Typography>
					<Typography component="p" variant="body1" color="textPrimary" className={paragraphClassName} >
						<Translate value="home:welcome:text" />
					</Typography>
					<Typography component="p" variant="body1" color="textPrimary" className={paragraphClassName} >
						<Translate value="about:page_content:5" />
					</Typography>
				</div>
				{render}
			</div>
		);
	}
}

const mapStateToProps = (state) => {
	return {
		selectedLangWriteFrom: state.I18nReducer.selectedLangWriteFrom,
		categories: state.CategoryReducer.categories.data,
		categoriesAreLoading: state.CategoryReducer.categoriesAreLoading,
	};
};
const mapDispatchToProps = (dispatch) => {
	return {
		fetchCategories: ({ shopId, page, perPage, orderBy, orderDirection }) =>
			dispatch(
				fetchCategories({ shopId, page, perPage, orderBy, orderDirection })
			),
	};
};
export default connect(mapStateToProps, mapDispatchToProps)(Home);
