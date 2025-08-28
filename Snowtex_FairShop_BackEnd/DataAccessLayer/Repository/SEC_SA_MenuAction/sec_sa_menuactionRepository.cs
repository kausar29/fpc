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

namespace RepositoryLayer.Repository.SEC_SA_MenuAction
{
    public partial class sec_sa_menuactionRepository : Isec_sa_menuactionRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(sec_sa_menuactionEntity sec_sa_menuaction, DynamicParameters param)
        {
            if (sec_sa_menuaction.id.HasValue)
                param.Add("@Id", sec_sa_menuaction.id);
            if (!(string.IsNullOrEmpty(sec_sa_menuaction.actionname)))
                param.Add("@ActionName", sec_sa_menuaction.actionname);
            
            if (sec_sa_menuaction.active.HasValue)
                param.Add("@Active", sec_sa_menuaction.active);

            //Common Security
            if (sec_sa_menuaction.userid > 0)
                param.Add("@UserId", sec_sa_menuaction.userid);
            if (sec_sa_menuaction.adloginid.HasValue)
                param.Add("@ADLoginId", sec_sa_menuaction.adloginid);

        }
        #endregion

        #region AddEdit Operation
        public string AddUpdate(sec_sa_menuactionEntity sec_sa_menuaction)
        {
            string returnCode = "";
            const string SP = "SEC_SA_Menu_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_sa_menuaction, param);
                param.Add("@IsCheck", 1);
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

        #region GridALL
        public GridEntity<sec_sa_menuactionEntity> GetGrid(GridOptions options)
        {
            return CommonGet<sec_sa_menuactionEntity>.GetGridData(options, "SEC_SA_Menu_Grid", "GET_GRID", "ID");
        }
        public List<sec_sa_menuactionEntity> GetGridInsertMenu()
        {
            return _common.Select_Data_List<sec_sa_menuactionEntity>("SEC_SA_Menu_Select", "get_menu_action");
        }
        #endregion

        #region GetByID
        public List<sec_sa_menuactionEntity> GetByID(string id)
        {
            return _common.Select_Data_List<sec_sa_menuactionEntity>("SEC_SA_Menu_Select", "get_all_by_id", id);
        }
        public List<sec_sa_menuactionEntity> GetGridUpdateMenu(string id)
        {
            return _common.Select_Data_List<sec_sa_menuactionEntity>("SEC_SA_Menu_Select", "get_menu_action_by_menuid", id);
        }
        #endregion

        #region Delete

        public string Delete(sec_sa_menuactionEntity sec_sa_menuaction)
        {
            string returnCode = "";
            const string SP = "SEC_SA_Menu_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_sa_menuaction, param);
                param.Add("@IsCheck", 0);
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
    }
}
