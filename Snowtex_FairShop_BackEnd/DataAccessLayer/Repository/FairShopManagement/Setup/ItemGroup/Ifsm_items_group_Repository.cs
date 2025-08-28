using BusinessDataModel.Entities.FairShopManagement.Setup;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.Setup.ItemGroup
{
    public partial interface Ifsm_items_group_Repository
    {
        Task<ResultObject> DeleteItemGroup(FSM_BS_Item_Group_Head_Model obj);
        Task<List<Dictionary<string, string>>> GetGroup();
        Task<List<Dictionary<string, string>>> GetGroupDetails(int? Id);
        Task<List<Dictionary<string, string>>> GetProductItem(int? GroupId);
        Task<ResultObject> SaveItemGroup(FSM_BS_Item_Group_Head_Model obj);
        Task<ResultObject> UpdateItemGroup(FSM_BS_Item_Group_Head_Model obj);
    }
}
