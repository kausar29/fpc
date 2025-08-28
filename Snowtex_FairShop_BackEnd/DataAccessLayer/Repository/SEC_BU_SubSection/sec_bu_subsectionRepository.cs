using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;

namespace RepositoryLayer.Repository.SEC_BU_SubSection
{
    public class sec_bu_subsectionRepository : Isec_bu_subsectionRepository
    {
        readonly CommonDataService _common = new CommonDataService ();

        #region FillParameter
        private void FillParameter (sec_bu_subsectionEntity sec_subsection, DynamicParameters param)
        {
            if (sec_subsection.id.HasValue)
                param.Add ("@Id", sec_subsection.id);
            if (!(string.IsNullOrEmpty (sec_subsection.subsectionname)))
                param.Add ("@SubSectionName", sec_subsection.subsectionname);
            if (!(string.IsNullOrEmpty (sec_subsection.remarks)))
                param.Add ("@Remarks", sec_subsection.remarks);
            //if (sec_departments.tabletypeid.HasValue)
            //    param.Add("@TableTypeId", sec_departments.tabletypeid);
            if (sec_subsection.active.HasValue)
                param.Add ("@Active", sec_subsection.active);

            //Common Security
            if (sec_subsection.userid > 0)
                param.Add ("@UserId", sec_subsection.userid);
            if (sec_subsection.adloginid.HasValue)
                param.Add ("@ADLoginId", sec_subsection.adloginid);

        }
        #endregion

        #region AddEdit Operation
        public string AddUpdate (sec_bu_subsectionEntity sec_subsection)
        {
            string returnCode = "";
            const string SP = "SEC_BU_SubSection_Insert";
            try
            {
                using var con = new SqlConnection (Connection.con);
                var param = new DynamicParameters ();
                FillParameter (sec_subsection, param);
                param.Add ("@IsCheck", 1);
                returnCode = con.Query<string> (SP, param, commandType: CommandType.StoredProcedure).SingleOrDefault ();
            }
            catch (Exception ex)
            {

                throw new Exception(ex.Message);
            }
            return returnCode;
        }

        #endregion

        #region GridALL
        public GridEntity<sec_bu_subsectionEntity> GetGrid (GridOptions options, string param1)
        {
            return CommonGet<sec_bu_subsectionEntity>.GetGridData (options, "SEC_BU_SubSection_Grid", "GET_GRID", "ID", param1);
        }
        #endregion

        #region GetByID
        public List<sec_bu_subsectionEntity> GetByID (string id)
        {
            return _common.Select_Data_List<sec_bu_subsectionEntity> ("Common_Select_By_Id", "get_sec_bu_subsection_by_id", id);
        }
        #endregion

        #region Delete

        public string Delete (sec_bu_subsectionEntity sec_subsection)
        {
            string returnCode = "";
            const string SP = "SEC_BU_SubSection_Insert";
            try
            {
                using var con = new SqlConnection (Connection.con);
                var param = new DynamicParameters ();
                FillParameter (sec_subsection, param);
                param.Add ("@IsCheck", 0);
                returnCode = con.Query<string> (SP, param, commandType: CommandType.StoredProcedure).SingleOrDefault ();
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
