import React, { Component, Suspense, lazy } from 'react';
import { connect } from 'react-redux';
import axios from 'axios';
import { BrowserRouter, Route, Switch, Redirect } from 'react-router-dom';
import { Button, Layout, Result } from 'antd';
import Loader from './Loader';
import Sidebar from './Sidebar';
import AppLayout from './AppLayout';
import PrivateRouteWithModule from './Routes/PrivateRouteWithModule';
import { fetchCurrentUserData } from '../actions';

// 컴포넌트 import
const LandingPage = lazy(() => import('./LandingPage'));
const Profile = lazy(() => import('./Profile'));
const SignupForm = lazy(() => import('./SignupForm'));
const TermsOfService = lazy(() => import('./TermsOfService'));
const DataUpload = lazy(() => import('./DataUpload'));
const CoordDisplay = lazy(() => import('./CoordDisplay'));
// const OrderMaster = lazy(() => import('./OrderMaster'));
// const Allocation = lazy(() => import('./Allocation'));
// const Placement = lazy(() => import('./Placement'));
const PlacementByProduct = lazy(() => import('./PlacementByProduct'));
const UserList = lazy(() => import('./UserList'));

const styles = {
    layout: { height: '100vh' },
    result: {
        height: '80vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
    },
};

class App extends Component {
    // 컴포넌트 마운트시 현재 사용자 정보 & 파이어베이스 노티피케이션 요청
    async componentDidMount() {
        await this.props.fetchCurrentUserData();
    }

    render() {
        return (
            <BrowserRouter>
                <Layout style={styles.layout}>
                    {this.props.current_user.data && this.props.current_user.data.is_email_auth && (
                        <Sidebar />
                    )}
                    <AppLayout>
                        <Suspense fallback={<Loader height="100%" delay={500} />}>
                            <Switch>
                                <Route
                                    exact
                                    path="/"
                                    render={() => {
                                        // 현재 사용자 정보가 있을시 레벨 1~3 단계 접근 가능 메뉴를 하나로 취합 & feature_id로 sort
                                        if (
                                            this.props.current_user.data !== 'Needs login' &&
                                            this.props.current_user.data
                                        ) {
                                            const allMenus = [
                                                ...this.props.level1Menus,
                                                ...this.props.level2Menus,
                                                ...this.props.level3Menus,
                                            ].sort((a, b) => a.feature_id - b.feature_id);

                                            // 접근 가능 메뉴가 없을시 경고 출력
                                            if (allMenus.length === 0) {
                                                return (
                                                    <div style={styles.result}>
                                                        <Result
                                                            status="warning"
                                                            title="Access Denied"
                                                            subTitle="You do not have any permissions to access the menu. Please contact the system administrator"
                                                        />
                                                        <Button
                                                            icon="logout"
                                                            onClick={async () => {
                                                                await axios.get('/api/logout');
                                                                window.location.href = '/';
                                                            }}
                                                        >
                                                            Logout
                                                        </Button>
                                                    </div>
                                                );
                                            }

                                            // 레벨 1~3 메뉴들중 url 이 있는 메뉴를 선택후 이동
                                            const firstAvailableUrl = allMenus.find(
                                                ({ url }) => url,
                                            );
                                            return (
                                                <Redirect
                                                    to={
                                                        firstAvailableUrl
                                                            ? firstAvailableUrl.url
                                                            : '/'
                                                    }
                                                />
                                            );
                                            // url 없을시 랜딩페이지로 이동
                                        } else {
                                            return <LandingPage />;
                                        }
                                    }}
                                />
                                <Route
                                    exact
                                    path="/policy"
                                    render={props => {
                                        // 시스템에 접속 되어있을시 / path 로 강제이동
                                        if (this.props.current_user.data) {
                                            return <Redirect to="/" />;
                                        } else {
                                            return <TermsOfService {...props} />;
                                        }
                                    }}
                                />

                                {/* <PrivateRouteWithModule
                                    path="/process/ordermaster"
                                    component={OrderMaster}
                                    featureID={6100}
                                /> */}
                                {/* <PrivateRouteWithModule
                                    path="/process/allocation"
                                    component={Allocation}
                                    featureID={6100}
                                /> */}
                                {/* <PrivateRouteWithModule
                                    path="/process/placement/order"
                                    component={Placement}
                                    featureID={6100}
                                /> */}
                                <PrivateRouteWithModule
                                    path="/process/placement/product"
                                    component={PlacementByProduct}
                                    featureID={6100}
                                />
                                <PrivateRouteWithModule
                                    path="/process/display"
                                    component={CoordDisplay}
                                    featureID={6100}
                                />

                                <PrivateRouteWithModule
                                    path="/user/list"
                                    component={
                                        this.props.current_user.data.is_system_admin
                                            ? UserList
                                            : DataUpload
                                    }
                                    featureID={7100}
                                />
                                <PrivateRouteWithModule
                                    path="/process/dataupload"
                                    component={DataUpload}
                                    featureID={6100}
                                />
                                <PrivateRouteWithModule
                                    path="/profile/info"
                                    component={Profile}
                                    featureID={8100}
                                />
                                <Route
                                    exact
                                    path="/signup"
                                    render={props => {
                                        // 접속된 사용자가 있을시 / path 로 강제이동
                                        if (this.props.current_user.data) {
                                            return <Redirect to="/" />;
                                        } else {
                                            return <SignupForm {...props} />;
                                        }
                                    }}
                                />
                                {/* 위에 명시된 route 이외의 url을 입력하면 / path 로 강제이동 */}
                                <Route exact path="*" render={() => <Redirect to="/" />} />
                            </Switch>
                        </Suspense>
                    </AppLayout>
                </Layout>
            </BrowserRouter>
        );
    }
}

function mapStateToProps({ current_user, selected_module }) {
    return {
        current_user,
        level1Menus: current_user.data.menu?.level_1_menus,
        level2Menus: current_user.data.menu?.level_2_menus,
        level3Menus: current_user.data.menu?.level_3_menus,
        selected_module,
    };
}

export default connect(mapStateToProps, {
    fetchCurrentUserData,
})(App);
