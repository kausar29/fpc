using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement.LadgerTransaction
{
    public class PFLadgerDatas : BaseEntry_WithOutID
    {
                               
        public int Id { get; set; }
        public string TransactionDate { get; set; }
        public int IsOpening { get; set; }
        public int VoucherTypeId { get; set; }
        public string ChequeNumber { get; set; }
        public string ChequeDate { get; set; }
        public int GroupId { get; set; } 
        public int SerialNo { get; set; }  
        public int storeid { get; set; }    
        public int CompanyId { get; set; }  
        public string CompanyName { get; set; }  
        //public List<TypeLadgerDebitCreditDatas> TypeLadgerDebitCreditDatas { get; set; }
        public List<Type_FSM_ACC_LedgerDebitCreditDatas> Type_FSM_ACC_LedgerDebitCreditData { get; set; } 
    }
    public class TypeLadgerDebitCreditDatas
    {
        public long Id { get; set; }
        public long PFLadgerDataId { get; set; }
        public int AccountCodeDataId { get; set; }
        public long EmployeeId { get; set; }
        public int Year { get; set; }
        public int Month { get; set; }
        public decimal Debit { get; set; }
        public decimal Credit { get; set; }
        public int GroupId { get; set; }
    }

    public class Type_FSM_ACC_LedgerDebitCreditDatas 
    {
        public long Id { get; set; }
        public int AccountCodeId { get; set; }
        public decimal Debit { get; set; }
        public decimal Credit { get; set; }
        public int GroupId { get; set; }
    }

    public class VoucherTypeDatasVM
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string BName { get; set; }
        public int Active { get; set; }
        public string Code { get; set; }


    }
    public class AccountAssignDatasVM
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Remarks { get; set; }
        public int DebitCredit { get; set; }
        public bool IncludingEmployee { get; set; }
        public int DebitId { get; set; }
        public int CreditId { get; set; }
    }
    public class LadgerdatasVM
    {
       
        public long Id { get; set; }
        public DateTime TransactionDate { get; set; }
        public int IsOpening { get; set; }
        public int EntryType { get; set; }
        public string VoucherNo { get; set; }
        public int VoucherTypeId { get; set; }
        public string VoucherName { get; set; } 
        public string ChequeNumber { get; set; }
        public DateTime ChequeDate { get; set; }
        public int Approval { get; set; }
        public DateTime ClearanceDate { get; set; }
        public int LadgerDebitCreditId { get; set; }
        public int LedgerId { get; set; }
        public int AccountCodeId { get; set; }
        public string AccountName { get; set; } 
        public decimal Debit { get; set; }
        public decimal Credit { get; set; }
        public int GroupId { get; set; }
        public int SerialNo { get; set; }
        public string PowerName { get; set; } 
        public int HierarchyGroupId { get; set; } 
        public int CompanyId { get; set; } 
        public string CompanyName { get; set; }
        public int StoreId { get; set; }
        public string StoreName { get; set; }  
        public int active { get; set; } 
        public int createdby { get; set; } 
        public DateTime createdon { get; set; } 
        public int lastmodifiedby { get; set; } 
        public DateTime lastmodifiedon { get; set; } 
        public int ssogno { get; set; } 
        public string comments { get; set; } 

    }
    public class VoucherTypeWiseAccountAssignDatas : BaseEntry_WithOutID
    {
        public int Id { get; set; }
        public int VoucherTypeDataId { get; set; }
        public int AccountCodeDataId { get; set; }

    }
    public class FSM_BS_AccountHeadDataVm
    {
        public int Id { get; set; }
        public string AccountCode { get; set; }
        public string AccountName { get; set; }
        public string AccountBnName { get; set; }
        public int PowerNumber { get; set; }
        public int Active { get; set; }
        public int ParentId { get; set; }
        public int HierarchyId { get; set; }
        public int DebitOrCredit { get; set; }
        public bool IncludingEmployee { get; set; }
        public int? CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; }
        public int? LastModifiedBy { get; set; }
        public DateTime? LastModifiedOn { get; set; }
        public int? SsOgNo { get; set; }
        public string Comments { get; set; }
    }
    public class VoucherTypeWiseAccountAssignDatasVM
    {
        public int Id { get; set; }
        public int VoucherTypeDataId { get; set; }
        public int AccountCodeDataId { get; set; }
        public int Active { get; set; }
        public string VoucherTypeName { get; set; }
        public string VoucherTypeBN { get; set; }
        public string VoucherTypeCode { get; set; }
        public int AccountCode { get; set; }
        public string AccountName { get; set; }
        public string AccountBnName { get; set; }
        public int PowerNumber { get; set; }
        public int ParentId { get; set; }
        public int HierarchyId { get; set; }
        public int DebitOrCredit { get; set; }
        public bool IncludingEmployee { get; set; }
        public long? TotalCount { get; set; }
    }
    public class VoucherTypeWiseAccountDRCRData : BaseEntry_WithOutID
    {
        public int Id { get; set; }
        public int VoucherTypeDataId { get; set; }
        public int AccountCodeDataId { get; set; }
        public int DebitCredit { get; set; }
        public int PermitType { get; set; }
    }
    public class VoucherTypeWiseAccountDRCRDataVM
    {
        public int Id { get; set; }
        public int VoucherTypeDataId { get; set; }
        public int AccountCodeDataId { get; set; }
        public int DebitCredit { get; set; }
        public int PermitType { get; set; }
        public int Active { get; set; }
        public string VoucherTypeName { get; set; }
        public string VoucherTypeBN { get; set; }
        public string VoucherTypeCode { get; set; }
        public int AccountCode { get; set; }
        public string AccountName { get; set; }
        public string AccountBnName { get; set; }
        public int PowerNumber { get; set; }
        public int ParentId { get; set; }
        public int HierarchyId { get; set; }
        public int DebitOrCredit { get; set; }
        public bool IncludingEmployee { get; set; }
        public long? TotalCount { get; set; }
        public string? DebitOrCreditText { get; set; }
        public string? PermitTypeName { get; set; }
    }
    public class CompanyData
    {
        public int Id { get; set; }
        public string CompanyCode { get; set; }
        public string CompanyShortName { get; set; }
        public string CompanyName { get; set; }
        public string CompanyBnName { get; set; }
    }

    public class FSM_ACC_Ledger_Upload_Model : BaseEntry_WithOutID 
    {
       public  List<FSM_ACC_Ledger_Upload_Type> uploaddata { get; set; }  
    }
    public class FSM_ACC_Ledger_Upload_Type   
    {
        public string sl { get; set; }
        public string accountcode { get; set; }
        public string accountname { get; set; }
        public string vouchertype { get; set; }
        public string chequeorinvoiceno { get; set; }
        public string chequeorinvoicedate { get; set; }
        public string narration { get; set; }
        public string debit { get; set; }
        public string credit { get; set; }
        public string relationalnumber { get; set; }
        public string mirrorvoucherno { get; set; }
        public string storeshortname { get; set; }
        public string companyshortname { get; set; }
        public string transactiondate { get; set; }
        public string isopening { get; set; }

     }

     
}
