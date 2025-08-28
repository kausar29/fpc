using BusinessDataModel.Entities;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.FairShopManagement.TransactionOX;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.Transaction
{
    public partial interface Ifsm_transactionsOXRepository
    {
        Task<List<TransactionOXModel>> AddOXTransaction(List<TransactionOXModel> _addDataValue);
        Task<List<TransactionOXItemModel>> GetFSM_Store_Wise_StockDatas(int? itemid, int? storeid);
        Task<fsm_member_info> GetMemberShipInformation(string punchcardno);
    }
}
