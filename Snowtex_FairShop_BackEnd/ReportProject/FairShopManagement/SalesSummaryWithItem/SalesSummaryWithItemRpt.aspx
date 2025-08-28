<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="SalesSummaryWithItemRpt.aspx.cs" Inherits="ReportProject.FairShopManagement.SalesSummaryWithItem.SalesSummaryWithItemRpt" %>
<%@ Register assembly="Microsoft.ReportViewer.WebForms" namespace="Microsoft.Reporting.WebForms" tagprefix="rsweb" %>

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <title>Snowtex ERP</title>
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.3.1/jquery.min.js"></script>

    <style>
        /* Ensure full height and prevent scrolling issues */
        html, body {
            margin: 0;
            padding: 0;
            height: 100%;
            overflow: hidden;
        }

        /* Make form fill the viewport */
        form {
            height: 100%;
            margin: 0;
        }

        /* Set the ReportViewer to occupy full viewport height */
        #ReportViewer1 {
            height: calc(100vh - 0px); /* Full viewport height */
            width: 100%;
        }
    </style>
</head>
<body>
    <form id="form2" runat="server" style="height: 100%; margin: 0;">
        <asp:ScriptManager ID="ScriptManager1" runat="server" AsyncPostBackTimeout="360000"></asp:ScriptManager>

        <rsweb:ReportViewer 
            ID="ReportViewer1" 
            runat="server" 
            BackColor="#99CCFF" 
            BorderColor="Black" 
            ClientIDMode="AutoID" 
            BorderStyle="Solid" 
            Width="100%" 
            Height="100%" 
            InternalBorderColor="204, 204, 204" 
            InternalBorderStyle="Solid" 
            InternalBorderWidth="1px" 
            ToolBarItemPressedBorderColor="51, 102, 153" 
            ToolBarItemPressedHoverBackColor="153, 187, 226">
            
         <%--   <LocalReport ReportPath="FairShopManagement\SalesSummaryWithItem\SalesSummaryWithItemRpt.rdlc"></LocalReport>--%>
        </rsweb:ReportViewer>
    </form>

    <script>
        $(document).ready(function () {
            // Center table rows inside the ReportViewer
            $('#ReportViewer1_fixedTable tbody tr').attr("align", "center");
        }); 

    </script>
</body>
</html>
