using BusinessDataModel.Entities;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.FairShopManagement.Mail;
using BusinessDataModel.EntityBase;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.Transaction
{
    public partial interface Ifsm_transactionsRepository
    {
       Task<fsm_item_select_vm> GetDateWiseSalesRateOnlyPOS(int itemid, int storeid, int locationid);
        Task<fsm_item_select_vm> GetDateWiseSalesRateByMember(int itemid, int storeid, long memberid);
        Task<List<CommonDropdownEntity>> GetLocationTrackingByRack(int id);
        Task<fsm_member_info> GetMemberShipInformation(string id, int userId, int punchcardno = 0);
        Task<transaction_details_vm> GetAddToCartByScanner(fsm_item_select_vm itemVm, int storeid, int locationid);
       // Task<int> GetTransaction_ChecFking_ByMember(long id, int itemGroupId, int requisitionType, DateTime? transactionDate);
        Task<Input_Output_Vm> AddUpdate(transaction_vm _addDataValue);
        Task<Input_Output_Vm> AddUpdatePOS(transaction_vm _addDataValue);
        Task<List<transaction_details_vm>> GetProcessingCost(long id);
        Task<Input_Output_Vm> PostProcessingCostSave(transaction_vm _addDataValue);
        Task<Input_Output_Vm> DeliveryPointUpdate(transaction_vm locationUpdateVm);
        Task<Input_Output_Vm> InvoiceStatusChanaged(fsm_approval_status_changed invoiceinfoVm);
        Task<Input_Output_Vm> InvoiceReturnAdd(transaction_vm _dataValue);
        Task<InvoiceinfoVm> DeliveryPoint(string transactionDate, string memberShipNo, int punchCardno = 0, int userId = 0);
        Task<Input_Output_Vm> NewDeliveryDone(long id, long? payrollId, int transactionType, DateTime? transactionDate, decimal amount, int payrollConnectId, int userid);
        //Task<Input_Output_Vm> DeliveryDone(long id, long payrollId, int payrollConnectId, long memberId, string memberShipNo,
        //                                decimal amount, int userId, Guid adloginId);
        Task<InvoiceinfoVm> GetByID(long id);
        Task<GridEntity<InvoiceinfoVm>> GetAllInvoiceNumber(GridOptions options, string memberId, string fromDate, string toDate, string invoiceNo,
            string transactionType, string requistionType, string memberType, string locationId, string StoreId, string compeleted = "-1", int typeId = 0);
        Task<InvoiceinfoVm> GetByInvoiceNumber(int storeid, string invoiceNumber, string transactionDate, int transactionType = 2);
        Task<Input_Output_Vm> GetOTP(string mobilenumber, int userid,decimal amount);
        Task<List<Dictionary<string, string>>> GetRequsitionListByPunch(string punchcardno,string date, int userid = 0);
        Task<List< fsm_item_select_vm>> GetDateWiseSalesRateByMember_bulk(List<int> itemidList, long memberid);
        Task<List<InvoiceinfoVm>> DeliveryPointBulk(string memberShipNo, int punchCardno, int userId);
        Task<List<Dictionary<string, string>>> GetTransactionSummaryByMemberShipId(long membershipId);
        Task<int> GetTransaction_Checking_ByMember(long id, int itemGroupId, int requisitionType, DateTime? transactionDate);
        Task<InvoiceinfoVm> GetByInvoiceNumberForCancel(int storeid, string invoiceNumber, string transactionDate, int transactionType);
        Task<Input_Output_Vm> InvoiceCancel(transaction_vm _dataValue);
        Task<Input_Output_Vm> DeleteOrderItem(item_add_delete_vm _dataValue);
        Task<Input_Output_Vm> AddOrderItem(item_add_delete_vm _dataValue);
        Task<List<Dictionary<string, string>>> GetRequsitionListByPunchPrint(string punchcardno, int userid);
        Task<List<BillGenerateModel>> GetBillGenerateData(int StoreId, DateTime Fromdate, DateTime Todate, long MemberId);
        Task<Input_Output_Vm> PostBillGenerateData(int userid, int storeid, long membershipId, List<FPCReferIdModel> obj);
        Task<List<BillGenerateModel>> GetDailyBillData(int StoreId, DateTime Fromdate, DateTime Todate, long MemberId, int Approval);
        Task<ResultObject> SaveSingleBillApproval(int UserId, long LedgerId);
        Task<ResultObject> SaveBulkBillApproval(int UserId,  string LedgerIdList);
        Task<GridEntity<InvoiceinfoVm>> GetLocationMapingLockerAssign(GridOptions options, string memberId, string fromDate, string toDate, string invoiceNo, string transactionType, string requistionType, string memberType, string locationId, string storeId, string compeleted, int typeId);
        Task<GridEntity<InvoiceinfoVm>> GetLocationMapingLockerAssignedList(GridOptions options, string memberId, string fromDate, string toDate, string invoiceNo, string transactionType, string requistionType, string memberType, string locationId, string storeId, string compeleted, int typeId);
        /*Task<string> SendGlobalMessageAsync(MessageSendModel smsObj);  
Task<string> SendGlobalMailAsync(MailSendModel mailObj);  */
    }
}
