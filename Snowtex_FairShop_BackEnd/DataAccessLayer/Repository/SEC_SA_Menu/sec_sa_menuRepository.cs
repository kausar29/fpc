using BusinessDataModel.Entities.Security;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using RepositoryLayer.DBConnection;
using RepositoryLayer.Repository.SEC_Departments;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;

namespace RepositoryLayer.Repository.SEC_SA_Menu
{
    public partial class sec_sa_menuRepository : Isec_sa_menuRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(sec_sa_menuEntity sec_sa_menu, DynamicParameters param)
        {
            if (sec_sa_menu.id.HasValue)
                param.Add("@Id", sec_sa_menu.id);
            if (!(string.IsNullOrEmpty(sec_sa_menu.menuname)))
                param.Add("@MenuName", sec_sa_menu.menuname);
            if (!(string.IsNullOrEmpty(sec_sa_menu.bnmenu)))
                param.Add("@BNMenu", sec_sa_menu.bnmenu);
            if (!(string.IsNullOrEmpty(sec_sa_menu.menuurl)))
                param.Add("@MenuUrl", sec_sa_menu.menuurl);
            if (!(string.IsNullOrEmpty(sec_sa_menu.menutitle)))
                param.Add("@MenuTitle", sec_sa_menu.menutitle);
            if (!(string.IsNullOrEmpty(sec_sa_menu.menuicon)))
                param.Add("@MenuIcon", sec_sa_menu.menuicon);
            if (sec_sa_menu.serialno.HasValue)
                param.Add("@SerialNo", sec_sa_menu.serialno);
            if (sec_sa_menu.menureferid.HasValue)
                param.Add("@MenuReferId", sec_sa_menu.menureferid);
            if (sec_sa_menu.menupositionid.HasValue)
                param.Add("@MenuPositionId", sec_sa_menu.menupositionid);
            if (sec_sa_menu.menutypeid.HasValue)
                param.Add("@MenuTypeId", sec_sa_menu.menutypeid);
            if (sec_sa_menu.active.HasValue)
                param.Add("@Active", sec_sa_menu.active);
            //if (!(string.IsNullOrEmpty(sec_sa_menu.parentmenu)))
            //    param.Add("@ParentMenu", sec_sa_menu.parentmenu);

            //Common Security
            //Common Security
            if (sec_sa_menu.userid > 0)
                param.Add("@UserId", sec_sa_menu.userid);
            if (sec_sa_menu.adloginid.HasValue)
                param.Add("@ADLoginId", sec_sa_menu.adloginid);

        }
        private void FillParameterMenu(menu_treeEntity sec_sa_menu, DynamicParameters param)
        {
            //if (sec_sa_menu.Id.HasValue)
            //    param.Add("@Id", sec_sa_menu.Id);
            //if (sec_sa_menu.Menuid.HasValue)
            //    param.Add("@MenuId", sec_sa_menu.Menuid);

            //if (sec_sa_menu.SerialNo.HasValue)
            //    param.Add("@SerialNo", sec_sa_menu.SerialNo);

            //if (sec_sa_menu.Active.HasValue)
            //    param.Add("@Active", sec_sa_menu.Active);
            ////if (!(string.IsNullOrEmpty(sec_sa_menu.parentmenu)))
            ////    param.Add("@ParentMenu", sec_sa_menu.parentmenu);

            ////Common Security
            ////Common Security
            //if (sec_sa_menu.userid > 0)
            //    param.Add("@UserId", sec_sa_menu.userid);
            //if (sec_sa_menu.adloginid.HasValue)
            //    param.Add("@ADLoginId", sec_sa_menu.adloginid);

        }
        #endregion

        #region AddEdit Operation
        public string AddUpdate(sec_sa_menuEntity sec_sa_menu)
        {
            string returnCode = "";
            const string SP = "SEC_SA_Menu_MenuAction_Insert_MD";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_sa_menu, param);
                param.Add("@IsCheck", 1);
                var Detail = new DataTable("tblSEC_SA_Menu_MenuAction");
                Detail.Columns.Add("Id");
                Detail.Columns.Add("ActionId");
                Detail.Columns.Add("ActionName");
                Detail.Columns.Add("RouteName");
                Detail.Columns.Add("Active");
                if (sec_sa_menu.actionlist != null)
                    foreach (var item in sec_sa_menu.actionlist)
                    {
                        DataRow row = Detail.NewRow();
                        row["Id"] = item.id;
                        row["ActionId"] = item.actionid;
                        row["ActionName"] = item.actionname;
                        row["RouteName"] = item.routename;
                        row["Active"] = item.active;
                        Detail.Rows.Add(row);
                    }

                DataSet dsMenuAction = new DataSet("dsMenuAction");
                dsMenuAction.Tables.Add(Detail);
                param.Add("@MenuAction", (dsMenuAction == null ? null : dsMenuAction.GetXml()));
                //param.Add("@MenuAction", SqlDbType.Xml).Value = (dsMenuAction == null ? null : dsMenuAction.GetXml());
                returnCode = con.Query<string>(SP, param, commandType: CommandType.StoredProcedure).SingleOrDefault();
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            return returnCode;
        }

        #endregion

        #region GridALL
        public GridEntity<sec_sa_menuEntity> GetGrid(GridOptions options, string param1)
        {
            return CommonGet<sec_sa_menuEntity>.GetGridData(options, "SEC_SA_Menu_Grid", "GET_GRID", "ID", param1);
        }

        #endregion

        #region GetByID
        public List<sec_sa_menuEntity> GetByID(string id)
        {
            return _common.Select_Data_List<sec_sa_menuEntity>("SEC_SA_Menu_Select", "get_all_by_id", id);
        }
        #endregion

        #region Delete

        public string Delete(sec_sa_menuEntity sec_sa_menu)
        {
            string returnCode = "";
            string MenuAction = "<dsMenuAction/>";
            const string SP = "SEC_SA_Menu_MenuAction_Insert_MD";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_sa_menu, param);
                param.Add("@IsCheck", 0);
                param.Add("@MenuAction", MenuAction);
                returnCode = con.Query<string>(SP, param, commandType: CommandType.StoredProcedure).SingleOrDefault();
            }
            catch (Exception ex)
            {
                returnCode = ex.Message;
                //throw;
            }
            return returnCode;
        }
        #endregion

        #region UserWiseMenuTree
        public List<menu_submenu_menuactionEntity> MenuTree(string id)
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("SEC_SA_User_MenuPermissionUser_Wise", "get_menu_by_userid", id);
        }
        public List<menu_submenu_menuactionEntity> ExcelTableData(string id)
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("Common_Select_By_Id", "get_pp_production_order_by_buyerid_header", id);
        }
        #endregion

        #region RoutePermission
        public List<menu_submenu_menuactionEntity> RoutePermission(string id)
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("SEC_SA_User_MenuPermissionUser_Wise", "get_route_by_userid", id);
        }
        #endregion

        #region UpdateMenuUserWise
        public string UpdateMenuUserWise(List<menu_treeEntity> menutree)
        {
            string returnCode = "";
            const string SP = "SEC_SA_User_Menu_Insert_MD";
            try
            {
                using var con = new SqlConnection(Connection.con);
                
                //FillParameter(menutree, param);

                foreach (var item in menutree)
                {
                    if (item.parentaction != null)
                    {
                        var param = new DynamicParameters();
                        param.Add("@Id", item.id);
                        param.Add("@UserId", item.userid);
                        param.Add("@MenuId", item.menuid);
                        param.Add("@MenuUserId", item.menuuserid);
                        param.Add("@SerialNo", item.serialno);
                        param.Add("@Active", item.active);
                        param.Add("@IsCheck", 1);
                        param.Add("@AdLoginId", item.adloginid);

                        var ParentActionDetail = new DataTable("tblSEC_SA_User_Menu_Menu_Action");
                        ParentActionDetail.Columns.Add("Id");
                        ParentActionDetail.Columns.Add("SA_User_MenuId");
                        ParentActionDetail.Columns.Add("MenuId");
                        ParentActionDetail.Columns.Add("Menu_MenuActionId");
                        ParentActionDetail.Columns.Add("Active");
                        foreach (var action in item.parentaction)
                        {

                            
                            DataRow row = ParentActionDetail.NewRow();
                            row["Id"] = action.id;
                            row["SA_User_MenuId"] = action.sa_user_menuid;
                            row["MenuId"] = action.menuid;
                            row["Menu_MenuActionId"] = action.menu_menuactionid;
                            row["Active"] = action.active;
                            ParentActionDetail.Rows.Add(row);
                        }

                        DataSet dsUserMenuAction = new DataSet("dsUserMenuAction");
                        dsUserMenuAction.Tables.Add(ParentActionDetail);
                        ParentActionDetail = null;
                        param.Add("@UserMenuAction", (dsUserMenuAction == null ? null : dsUserMenuAction.GetXml()));
                        returnCode = con.Query<string>(SP, param, commandType: CommandType.StoredProcedure).SingleOrDefault();
                    }
                    else
                    {
                        var paramsubparent = new DynamicParameters();
                        paramsubparent.Add("@Id", item.id);
                        paramsubparent.Add("@UserId", item.userid);
                        paramsubparent.Add("@MenuId", item.menuid);
                        paramsubparent.Add("@MenuUserId", item.menuuserid);
                        paramsubparent.Add("@SerialNo", item.serialno);
                        paramsubparent.Add("@Active", item.active);
                        paramsubparent.Add("@IsCheck", 1);
                        paramsubparent.Add("@AdLoginId", item.adloginid);
                        returnCode = con.Query<string>(SP, paramsubparent, commandType: CommandType.StoredProcedure).SingleOrDefault();
                        if (item.sub_parent !=null)
                        {
                            foreach (var subparent in item.sub_parent)
                            {
                                if (subparent.sub_parentaction !=null)
                                {
                                    var paramsubparentaction = new DynamicParameters();
                                    paramsubparentaction.Add("@Id", subparent.id);
                                    paramsubparentaction.Add("@UserId", item.userid);
                                    paramsubparentaction.Add("@MenuId", subparent.menuid);
                                    paramsubparentaction.Add("@MenuUserId", subparent.menuuserid);
                                    paramsubparentaction.Add("@SerialNo", subparent.serialno);
                                    paramsubparentaction.Add("@Active", subparent.active);
                                    paramsubparentaction.Add("@IsCheck", 1);
                                    paramsubparentaction.Add("@AdLoginId", item.adloginid);

                                    var SubParentActionDetail = new DataTable("tblSEC_SA_User_Menu_Menu_Action");
                                    SubParentActionDetail.Columns.Add("Id");
                                    SubParentActionDetail.Columns.Add("SA_User_MenuId");
                                    SubParentActionDetail.Columns.Add("MenuId");
                                    SubParentActionDetail.Columns.Add("Menu_MenuActionId");
                                    SubParentActionDetail.Columns.Add("Active");
                                    foreach (var action in subparent.sub_parentaction)
                                    {

                                       
                                        DataRow row = SubParentActionDetail.NewRow();
                                        row["Id"] = action.id;
                                        row["SA_User_MenuId"] = action.sa_user_menuid;
                                        row["MenuId"] = action.menuid;
                                        row["Menu_MenuActionId"] = action.menu_menuactionid;
                                        row["Active"] = action.active;
                                        SubParentActionDetail.Rows.Add(row);
                                    }

                                    DataSet dsUserMenuAction = new DataSet("dsUserMenuAction");
                                    dsUserMenuAction.Tables.Add(SubParentActionDetail);
                                    SubParentActionDetail = null;
                                    paramsubparentaction.Add("@UserMenuAction", (dsUserMenuAction == null ? null : dsUserMenuAction.GetXml()));
                                    returnCode = con.Query<string>(SP, paramsubparentaction, commandType: CommandType.StoredProcedure).SingleOrDefault();
                                }
                                else
                                {
                                    var paramchild = new DynamicParameters();
                                    paramchild.Add("@Id", subparent.id);
                                    paramchild.Add("@UserId", item.userid);
                                    paramchild.Add("@MenuId", subparent.menuid);
                                    paramchild.Add("@MenuUserId", subparent.menuuserid);
                                    paramchild.Add("@SerialNo", subparent.serialno);
                                    paramchild.Add("@Active", subparent.active);
                                    paramchild.Add("@IsCheck", 1);
                                    paramchild.Add("@AdLoginId", item.adloginid);
                                    returnCode = con.Query<string>(SP, paramchild, commandType: CommandType.StoredProcedure).SingleOrDefault();
                                    if (subparent.child != null)
                                    {
                                        foreach (var child in subparent.child)
                                        {
                                            if (child.childaction !=null )
                                            {
                                                var paramchildaction = new DynamicParameters();
                                                paramchildaction.Add("@Id", child.id);
                                                paramchildaction.Add("@UserId", item.userid);
                                                paramchildaction.Add("@MenuId", child.menuid);
                                                paramchildaction.Add("@MenuUserId", child.menuuserid);
                                                paramchildaction.Add("@SerialNo", child.serialno);
                                                paramchildaction.Add("@Active", child.active);
                                                paramchildaction.Add("@IsCheck", 1);
                                                paramchildaction.Add("@AdLoginId", item.adloginid);

                                                var ChildActionDetail = new DataTable("tblSEC_SA_User_Menu_Menu_Action");
                                                ChildActionDetail.Columns.Add("Id");
                                                ChildActionDetail.Columns.Add("SA_User_MenuId");
                                                ChildActionDetail.Columns.Add("MenuId");
                                                ChildActionDetail.Columns.Add("Menu_MenuActionId");
                                                ChildActionDetail.Columns.Add("Active");
                                                foreach (var action in child.childaction)
                                                {

                                                    
                                                    DataRow row = ChildActionDetail.NewRow();
                                                    row["Id"] = action.id;
                                                    row["SA_User_MenuId"] = action.sa_user_menuid;
                                                    row["MenuId"] = action.menuid;
                                                    row["Menu_MenuActionId"] = action.menu_menuactionid;
                                                    row["Active"] = action.active;
                                                    ChildActionDetail.Rows.Add(row);
                                                }

                                                DataSet dsUserMenuAction = new DataSet("dsUserMenuAction");
                                                dsUserMenuAction.Tables.Add(ChildActionDetail);
                                                ChildActionDetail = null;
                                                paramchildaction.Add("@UserMenuAction", (dsUserMenuAction == null ? null : dsUserMenuAction.GetXml()));
                                                returnCode = con.Query<string>(SP, paramchildaction, commandType: CommandType.StoredProcedure).SingleOrDefault();
                                            }
                                            else
                                            {
                                                var paramsubchild = new DynamicParameters();
                                                paramsubchild.Add("@Id", child.id);
                                                paramsubchild.Add("@UserId", item.userid);
                                                paramsubchild.Add("@MenuId", child.menuid);
                                                paramsubchild.Add("@MenuUserId", child.menuuserid);
                                                paramsubchild.Add("@SerialNo", child.serialno);
                                                paramsubchild.Add("@Active", child.active);
                                                paramsubchild.Add("@IsCheck", 1);
                                                paramsubchild.Add("@AdLoginId", item.adloginid);
                                                returnCode = con.Query<string>(SP, paramsubchild, commandType: CommandType.StoredProcedure).SingleOrDefault();
                                                if (child.sub_child != null)
                                                {
                                                    foreach (var subchild in child.sub_child)
                                                    {
                                                        if (subchild.sub_childaction != null)
                                                        {
                                                            var paramsubchildaction = new DynamicParameters();
                                                            paramsubchildaction.Add("@Id", subchild.id);
                                                            paramsubchildaction.Add("@UserId", item.userid);
                                                            paramsubchildaction.Add("@MenuId", subchild.menuid);
                                                            paramsubchildaction.Add("@MenuUserId", subchild.menuuserid);
                                                            paramsubchildaction.Add("@SerialNo", subchild.serialno);
                                                            paramsubchildaction.Add("@Active", subchild.active);
                                                            paramsubchildaction.Add("@IsCheck", 1);
                                                            paramsubchildaction.Add("@AdLoginId", item.adloginid);

                                                            var SubChildActionDetail = new DataTable("tblSEC_SA_User_Menu_Menu_Action");
                                                            SubChildActionDetail.Columns.Add("Id");
                                                            SubChildActionDetail.Columns.Add("SA_User_MenuId");
                                                            SubChildActionDetail.Columns.Add("MenuId");
                                                            SubChildActionDetail.Columns.Add("Menu_MenuActionId");
                                                            SubChildActionDetail.Columns.Add("Active");
                                                            foreach (var action in subchild.sub_childaction)
                                                            {

                                                                
                                                                DataRow row = SubChildActionDetail.NewRow();
                                                                row["Id"] = action.id;
                                                                row["SA_User_MenuId"] = action.sa_user_menuid;
                                                                row["MenuId"] = action.menuid;
                                                                row["Menu_MenuActionId"] = action.menu_menuactionid;
                                                                row["Active"] = action.active;
                                                                SubChildActionDetail.Rows.Add(row);
                                                            }

                                                            DataSet dsUserMenuAction = new DataSet("dsUserMenuAction");
                                                            dsUserMenuAction.Tables.Add(SubChildActionDetail);
                                                            SubChildActionDetail = null;
                                                            paramsubchildaction.Add("@UserMenuAction", (dsUserMenuAction == null ? null : dsUserMenuAction.GetXml()));
                                                            returnCode = con.Query<string>(SP, paramsubchildaction, commandType: CommandType.StoredProcedure).SingleOrDefault();
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }


                }
            }
            catch (Exception )
            {

                throw ;
            }
            return returnCode;
        }
        #endregion
    }
}
