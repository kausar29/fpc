using BusinessDataModel.Entities.Security;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace RepositoryLayer.IRepository
{
    public partial interface Isec_userinfosRepository
    {
        string AddUpdate(sec_userinfosEntity sec_userinfos);
        string Delete(sec_userinfosEntity sec_userinfos);
        //string UserWiseMenu(string Id);
        IList<sec_userinfosEntity> ChechUser(sec_userinfosEntity sec_userinfos);
        IList<sec_userinfosEntity> AppChechUser(sec_userinfosEntity sec_userinfos);
        List<sec_userinfosEntity> GetByID(string id);
        GridEntity<sec_userinfosEntity> GetGrid(GridOptions options,string param1);

        List<menu_submenu_menuactionEntity> UserWiseMenu(string id);
        List<menu_submenu_menuactionEntity> UserWiseMenuAllCheckUncheck(string id,string type);

        //List<sec_company_userEntity> UserWiseCompany(string id);

        List<ApprLoginVm> GetByUserName(string userName, string employeeId);

        string RegisterUser(ApprLoginVm sec_userinfos, int tokenYesNo = 0);


        List<menu_submenu_menuactionEntity> GetUserById(string id);
        List<menu_submenu_menuactionEntity> ChangePassword(string password, string id);
        List<menu_submenu_menuactionEntity> ChangeEmail(string confirmEmail, string id);

        #region Fair Price Canteen
        List<dynamic> GetSalaryDeduction(int payrollid, int year, int month);
        List<menu_submenu_menuactionEntity> CheckUserBeforeChangePassword(string oldPassword, string id);
        List<menu_submenu_menuactionEntity> ForgotPassword(string password, string employeeId);
        #endregion

    }
}
