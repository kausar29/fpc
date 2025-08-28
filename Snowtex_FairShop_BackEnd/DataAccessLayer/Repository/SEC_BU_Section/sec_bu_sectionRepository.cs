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
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.SEC_BU_Section
{
    public class sec_bu_sectionRepository  : Isec_bu_sectionRepository
    {
        readonly CommonDataService _common = new CommonDataService ();

        #region FillParameter
        private void FillParameter (sec_bu_sectionEntity sec_section, DynamicParameters param)
        {
            if (sec_section.id.HasValue)
                param.Add ("@Id", sec_section.id);
            if (!(string.IsNullOrEmpty (sec_section.sectionname)))
                param.Add ("@SectionName", sec_section.sectionname);
            if (!(string.IsNullOrEmpty (sec_section.remarks)))
                param.Add ("@Remarks", sec_section.remarks);
            //if (sec_departments.tabletypeid.HasValue)
            //    param.Add("@TableTypeId", sec_departments.tabletypeid);
            if (sec_section.active.HasValue)
                param.Add ("@Active", sec_section.active);

            //Common Security
            if (sec_section.userid > 0)
                param.Add ("@UserId", sec_section.userid);
            if (sec_section.adloginid.HasValue)
                param.Add ("@ADLoginId", sec_section.adloginid);

        }
        #endregion

        #region AddEdit Operation
        public async Task<string> AddUpdate (sec_bu_sectionEntity sec_section)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Section_Insert";
            try
            {
                using var con = new SqlConnection (Connection.con);
                var param = new DynamicParameters ();
                FillParameter (sec_section, param);
                param.Add ("@IsCheck", 1);
                returnCode = await con.QuerySingleOrDefaultAsync<string>(SP, param, commandType: CommandType.StoredProcedure);
            }
            catch (Exception )
            {

                throw ;
            }
            return returnCode;
        }

        #endregion

        #region GridALL
        public GridEntity<sec_bu_sectionEntity> GetGrid (GridOptions options, string param1)
        {
            return CommonGet<sec_bu_sectionEntity>.GetGridData (options, "SEC_BU_Section_Grid", "GET_GRID", "ID", param1);
        }
        #endregion

        #region GetByID
        public List<sec_bu_sectionEntity> GetByID (string id)
        {
            return _common.Select_Data_List<sec_bu_sectionEntity> ("Common_Select_By_Id", "get_sec_bu_section_by_id", id);
        }
        #endregion

        #region Delete

        public async Task<string> Delete (sec_bu_sectionEntity sec_section)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Section_Insert";
            try
            {
                using var con = new SqlConnection (Connection.con);
                var param = new DynamicParameters ();
                FillParameter (sec_section, param);
                param.Add ("@IsCheck", 0);
                //returnCode = con.Query<string> (SP, param, commandType: CommandType.StoredProcedure).SingleOrDefault ();
                returnCode = await con.QuerySingleOrDefaultAsync<string>(SP, param, commandType: CommandType.StoredProcedure);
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
