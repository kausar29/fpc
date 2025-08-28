using Microsoft.Reporting.WebForms;
using ReportProject.GlobalModel;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

namespace ReportProject.FairShopManagement.TransactionReport
{
    public partial class TransactionSummary : System.Web.UI.Page
    {
        int callType = 0; 
        protected void Page_Load(object sender, EventArgs e)
        {
          
 
            if (!Page.IsPostBack)
            {
                string token = string.Empty;
                DateTime fromDate = DateTime.Today;
                DateTime toDate = fromDate;
                int transactionType = 0;
                int storeId = 0;
                int categoryId = 0;
                int subCategoryId = 0;
                int itemId = 0;
                int itemGroupId = 0;
                string memberShipNo = string.Empty;
                string invoiceNo = string.Empty;
                int requisitionType = 0;
                int orderType = 0;
                int isconfirmeddate = 0; 
           
                if (Request.QueryString["tkcnfrce"] != null)
                {
                    token = Request.QueryString["tkcnfrce"].ToString();
                    fromDate = Request.QueryString["fromdate"] == null ? fromDate : Convert.ToDateTime(Request.QueryString["fromdate"]);
                    toDate = Request.QueryString["todate"] == null ? toDate : Convert.ToDateTime(Request.QueryString["todate"]);
                    memberShipNo = Request.QueryString["membershipno"] == null ? "" : Request.QueryString["membershipno"].ToString();
                    transactionType = Request.QueryString["transactiontype"] == null ? transactionType : Convert.ToInt32(Request.QueryString["transactiontype"].ToString());
                    storeId = Request.QueryString["storeid"] == null ? transactionType : Convert.ToInt32(Request.QueryString["storeid"].ToString());

                    categoryId = Request.QueryString["categoryid"] == null ? categoryId : Convert.ToInt32(Request.QueryString["categoryid"].ToString());
                    subCategoryId = Request.QueryString["subcategoryid"] == null ? subCategoryId : Convert.ToInt32(Request.QueryString["subcategoryid"].ToString());
                    itemId = Request.QueryString["itemid"] == null ? itemId : Convert.ToInt32(Request.QueryString["itemid"].ToString());
                    itemGroupId = Request.QueryString["itemgroupid"] == null ? itemGroupId : Convert.ToInt32(Request.QueryString["itemgroupid"].ToString());
                    invoiceNo = Request.QueryString["invoiceno"] == null ? "" : Request.QueryString["invoiceno"].ToString();

                    requisitionType = Request.QueryString["requisitiontype"] == null ? 0 : Convert.ToInt32(Request.QueryString["requisitiontype"].ToString());
                    orderType = Request.QueryString["ordertype"] == null ? 0 : Convert.ToInt32(Request.QueryString["ordertype"].ToString());
                    isconfirmeddate = Request.QueryString["isconfirmeddate"] == null ? 0 : Convert.ToInt32(Request.QueryString["isconfirmeddate"].ToString());

                    callType = Request.QueryString["calltype"] == null ? 0 : Convert.ToInt32(Request.QueryString["calltype"]);

                    generateReport(fromDate, toDate, transactionType, storeId, memberShipNo, new CommnFiles().ResetInvoiceNumber(invoiceNo),
                        categoryId, subCategoryId, itemId, itemGroupId, requisitionType, orderType , isconfirmeddate);
                }
            }
        }
        protected void generateReport(DateTime fromDate, DateTime toDate, int transactionType,int storeId, string memberShipNo,
            int invoiceNo, int categoryId, int subCategoryId, int itemId, int itemGroupId, int requisitionType, int orderType, int isconfirmeddate)
        {
            DataTable dt = GetSPResult(fromDate, toDate, transactionType,storeId, memberShipNo,
                invoiceNo, categoryId, subCategoryId, itemId, itemGroupId, requisitionType, orderType, isconfirmeddate);

            ReportViewer1.LocalReport.DataSources.Clear();
            ReportViewer1.LocalReport.ReportPath = callType == 0
            ? Server.MapPath(@"\FairShopManagement\TransactionReport\TransactionSummary.rdlc")
            : Server.MapPath(@"\FairShopManagement\TransactionReport\TransactionSummary_ForPack.rdlc");


            ReportDataSource rd = new ReportDataSource("TransactionSelectDataSet", dt);
            ReportViewer1.LocalReport.DataSources.Add(rd);
            ReportViewer1.LocalReport.DisplayName = "Transaction_Summary_" + DateTime.Now.ToString("yyyyMMMddhhmmsstt");
            ReportViewer1.LocalReport.Refresh();
          }

        private DataTable GetSPResult(DateTime fromDate, DateTime toDate, int transactionType,int storeId, string memberShipNo,
            int invoiceNo, int categoryId, int subCategoryId, int itemId, int itemGroupId, int requisitionType, int orderType, int isconfirmeddate)
        {
            DataTable ResultsTable = new DataTable();
            SqlConnection conn = new SqlConnection(ConfigurationManager.ConnectionStrings["SqlFairShop"].ConnectionString);

            try
            {
                SqlCommand cmd = new SqlCommand("RPT_FSM_Transaction_Summary_Select", conn);
                cmd.Parameters.AddWithValue("@FromDate", fromDate);
                cmd.Parameters.AddWithValue("@ToDate", toDate);
                cmd.Parameters.AddWithValue("@TransactionType", transactionType);
                cmd.Parameters.AddWithValue("@StoreId", storeId);
                cmd.Parameters.AddWithValue("@MemberShipNo", memberShipNo);
                cmd.Parameters.AddWithValue("@DeliverySlipNo", invoiceNo);
                cmd.Parameters.AddWithValue("@CategoryId", categoryId);
                cmd.Parameters.AddWithValue("@SubCategoryId", subCategoryId);
                cmd.Parameters.AddWithValue("@ItemId", itemId);
                cmd.Parameters.AddWithValue("@ItemGroupId", itemGroupId);
                cmd.Parameters.AddWithValue("@RequisitionType", requisitionType);
                cmd.Parameters.AddWithValue("@OrderTypeNo", orderType);
                cmd.Parameters.AddWithValue("@isconfirmeddate", isconfirmeddate);
                cmd.CommandType = CommandType.StoredProcedure;

                SqlDataAdapter adapter = new SqlDataAdapter(cmd);
                adapter.Fill(ResultsTable);
            }

            catch (Exception ex)
            {
                throw ex;
                //Response.Write(ex.ToString());
            }
            finally
            {
                if (conn != null)
                {
                    conn.Close();
                }
            }

            return ResultsTable;
        }
    }
}