using BusinessDataModel.Entities.FairShopManagement.Setup;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.Setup.ItemGroup
{
    public class fsm_items_Gruop_Repository: Ifsm_items_group_Repository 
    {
        private readonly IDataManager _dataManager;
        public fsm_items_Gruop_Repository(IDataManager dataManager) 
        {
            _dataManager = dataManager;
        }
        private readonly string getSp = @"FSM_BS_Item_Group_Head_Select";
        private readonly string setSp = @"FSM_BS_Item_Group_Head_Insert";

        #region SetData Date: 15/10/2024 
        private readonly int Save = 1;
        private readonly int Update = 2;
        private readonly int Delete = 3; 

        private async Task<ResultObject> SetData(int? SaveOption, FSM_BS_Item_Group_Head_Model obj)
        {
            List<Type_FSM_BS_Item_Group_Details> GroupDetails = new List<Type_FSM_BS_Item_Group_Details>() { new Type_FSM_BS_Item_Group_Details() { ItemId = 0 } };
            if (obj.Group_Details == null) { obj.Group_Details = GroupDetails; }   

            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@SaveOption", SaveOption)); 
            parameterList.Add(new SqlParameter("@UserId", obj.userid));
            parameterList.Add(new SqlParameter("@Id", obj.Id));
            parameterList.Add(new SqlParameter("@GroupName", obj.GroupName));
            parameterList.Add(new SqlParameter("@OrderQty", obj.OrderQty)); 
            parameterList.Add(new SqlParameter("@MaxOrderTime", obj.MaxOrderTime));  
            parameterList.Add(new SqlParameter("@ItemGroupId", obj.ItemGroupId)); 
            parameterList.Add(new SqlParameter("@Type_FSM_BS_Item_Group_Details", await _dataManager.ListToDataTable(obj.Group_Details)));

            parameterList.Add(new SqlParameter("@IdentityValue", SqlDbType.Int, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            parameterList.Add(new SqlParameter("@ErrNo", SqlDbType.Int, 20, ParameterDirection.Output, false, 0, 0, "", DataRowVersion.Default, null));
            SqlParameter[] parameters = parameterList.ToArray();
            var objResult = await _dataManager.SaveDataBySP(_dataManager.GetFairCon(), setSp, parameters);
            return (objResult);
        }
        public async Task<ResultObject> SaveItemGroup( FSM_BS_Item_Group_Head_Model obj)
        {
            var result = await SetData(Save, obj);
            return result;
        }
        public async Task<ResultObject> UpdateItemGroup( FSM_BS_Item_Group_Head_Model obj) 
        {
            var result = await SetData(Update, obj);
            return result;
        }
        public async Task<ResultObject> DeleteItemGroup(FSM_BS_Item_Group_Head_Model obj)
        {
            var result = await SetData(Delete, obj); 
            return result;
        }
        #endregion
        #region GetData Date: 15/10/2024
        private readonly int LoadItem = 1,
               LoadGroup = 2,
               LoadGroupDetails  = 3;  
        private async Task<List<Dictionary<string, string>>> GetData(int loadoption, int? Id, int? GroupId)
        {
            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@LoadOption", loadoption));
            parameterList.Add(new SqlParameter("@Id", Id));
            parameterList.Add(new SqlParameter("@GroupId", GroupId)); 

            SqlParameter[] parameters = parameterList.ToArray();
            var lst = await _dataManager.ReturnDictionaryListBySP(_dataManager.GetFairCon(),getSp, parameters);  
            return new(lst);
        }

        public async Task<List<Dictionary<string, string>>> GetProductItem(int? GroupId) 
        {
            var lst = await GetData(LoadItem, null, GroupId);  
            return (lst);
        }
        public async Task<List<Dictionary<string, string>>> GetGroup() 
        {
            var lst = await GetData(LoadGroup, null, null); 
            return (lst);
        }

        public async Task<List<Dictionary<string, string>>> GetGroupDetails(int? Id) 
        {
            var lst = await GetData(LoadGroupDetails, Id, null); 
            return (lst);
        } 

        #endregion 



    }
}
