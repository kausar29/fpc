using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using RepositoryLayer.DBConnection;
using RepositoryLayer.Repository.SEC_Line;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;

namespace RepositoryLayer.Repository.SEC_Line
{
    public class sec_linesRepository : Isec_linesRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(sec_bu_lineEntity sec_lines, DynamicParameters param)
        {
            if (sec_lines.id.HasValue)
                param.Add("@Id", sec_lines.id);
            if (!(string.IsNullOrEmpty(sec_lines.linename)))
                param.Add("@LineName", sec_lines.linename);
            if (!(string.IsNullOrEmpty(sec_lines.linenamealias1)))
                param.Add("@LineNamealias1", sec_lines.linenamealias1);
            if (!(string.IsNullOrEmpty(sec_lines.linenamealias2)))
                param.Add("@LineNamealias2", sec_lines.linenamealias2);
            if (!(string.IsNullOrEmpty(sec_lines.linenamealias3)))
                param.Add("@LineNamealias3", sec_lines.linenamealias3);

            if (!(string.IsNullOrEmpty(sec_lines.remarks)))
                param.Add("@Remarks", sec_lines.remarks);
            //if (sec_departments.tabletypeid.HasValue)
            //    param.Add("@TableTypeId", sec_departments.tabletypeid);
            if (sec_lines.active.HasValue)
                param.Add("@Active", sec_lines.active);

            //Common Security
            if (sec_lines.userid > 0)
                param.Add("@UserId", sec_lines.userid);
            if (sec_lines.adloginid.HasValue)
                param.Add("@ADLoginId", sec_lines.adloginid);

        }
        #endregion

        #region AddEdit Operation
        public string AddUpdate(sec_bu_lineEntity sec_lines)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Line_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_lines, param);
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
        public GridEntity<sec_bu_lineEntity> GetGrid(GridOptions options, string param1)
        {
            return CommonGet<sec_bu_lineEntity>.GetGridData(options, "SEC_BU_Line_Grid", "GET_GRID", "ID", param1);
        }
        #endregion

        #region GetByID
        public List<sec_bu_lineEntity> GetByID(string id)
        {
            return _common.Select_Data_List<sec_bu_lineEntity>("SEC_BU_Line_Select", "get_all_by_id", id);
        }
        #endregion

        #region Delete

        public string Delete(sec_bu_lineEntity sec_lines)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Line_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_lines, param);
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
