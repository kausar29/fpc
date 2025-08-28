using BusinessDataModel.Entities;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using RepositoryLayer.IRepository;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;
using System.IO;
using Newtonsoft.Json;
using BusinessDataModel.Entities.Security;

namespace AdminPanel.Controllers.Security
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/UserInfos")]
    [ApiController]
    public class UserInfosController : Controller
    {
        #region Constractor
        private IConfiguration _config;
        private readonly Isec_userinfosRepository _sec_userinfos;
        public UserInfosController(Isec_userinfosRepository sec_userinfos,IConfiguration config)
        {
            _sec_userinfos = sec_userinfos;
            _config = config;
        }
        #endregion

       
        [Route("CreateUpdate")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateUpdate(sec_userinfosEntity sec_userinfos)
        {
            string result = _sec_userinfos.AddUpdate(sec_userinfos);

            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }


       

       
        [Authorize]
        [Route("GetAll")]
        [HttpPost]
        public async Task<IActionResult> GetAll(GridOptions options,string param1)
        {
            var result = _sec_userinfos.GetGrid(options, param1);
            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }

       
        [Route("GetByID/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> GetByID(string id)
            {

            var result = _sec_userinfos.GetByID(id).FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }

       
        [Route("Delete")]
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Delete(sec_userinfosEntity sec_userinfos)
        {

            string result = _sec_userinfos.Delete(sec_userinfos);

            //await
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }

       
        [Authorize]
        [Route("UserWiseMenu/{id}")]
        [HttpPost]
        public async Task<IActionResult> UserWiseMenu(string id)
        {

            var result = _sec_userinfos.UserWiseMenu(id).ToList().FirstOrDefault();

            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result.menujson });
        }
        [Authorize]
        [Route("UserWiseMenuAllCheckUncheck/{id}/{type}")]
        [HttpPost]
        public async Task<IActionResult> UserWiseMenuAllCheckUncheck(string id,string type)
        {

            var result = _sec_userinfos.UserWiseMenuAllCheckUncheck(id, type).ToList().FirstOrDefault();

            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result.menujson });
        }

       /* [Authorize]
        [Route("UserWiseCompany/{id}")]
        [HttpPost]
        public async Task<IActionResult> UserWiseCompany(string id)
        {

            var result = _sec_userinfos.UserWiseCompany(id).ToList();

            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }*/

        //[Route("UpdateUser")]
        //[HttpPost]
        //[Authorize]
        //public async Task<IActionResult> UpdateUser(sec_userinfosEntity sec_userinfos)
        //{
        //    #region Comment
        //    //var sec_userinfos = JsonConvert.DeserializeObject<sec_userinfosEntity>(form["metadata"]);


        //    //var folderName = Path.Combine("UserPhoto", "Images");
        //    //var pathToSave = Path.Combine(Directory.GetCurrentDirectory(), folderName);
        //    //var dbPath = "";
        //    //if (form.Files.Count > 0)
        //    //{
        //    //    var file = form.Files.First();
        //    //    var extension = Path.GetExtension(file.FileName);
        //    //    //var fileName = ContentDispositionHeaderValue.Parse(file.ContentDisposition).FileName.Trim('"');
        //    //    var fullPath = Path.Combine(pathToSave, sec_userinfos.username+extension);
        //    //    dbPath = Path.Combine(folderName, sec_userinfos.username + extension);
        //    //    using (var stream = new FileStream(fullPath, FileMode.Create))
        //    //    {
        //    //        file.CopyTo(stream);
        //    //    }
        //    //}
        //    //sec_userinfos.photo = dbPath;
        //    #endregion


        //    int result = _sec_userinfos.Add(sec_userinfos);

        //    //await
        //    await Task.Delay(1).ConfigureAwait(true);

        //    return Ok(new { res = result });
        //}


        #region Get User Profile by ID
        [Authorize]
        [Route("UserProfile/{id}")]
        [HttpPost]
        public async Task<IActionResult> GetUserById(string id)
        {

            var result = _sec_userinfos.GetUserById(id).ToList().FirstOrDefault();

         await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result });
        }
        #endregion

        #region ChangePassword
        [Route("ChangePassword/{password}/{id}")]
       [Authorize]
        [HttpPost]
        public async Task<IActionResult> ChangePassword(string password, string id)
        {
            var result = _sec_userinfos.ChangePassword(password, id).FirstOrDefault();
            if (result!=null)
            {
                List<MenuJson> myArray = JsonConvert.DeserializeObject<List<MenuJson>>(result.menujson).ToList();
                if(myArray.Count>0)
                {
                    result.status = myArray[0].Id > 0 ? "200" : "500";
                    result.message = "Password has been changed successfully.";
                }
            }
            else
            {
                result.status =  "500";
            }
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion

        #region ForgotPassword
        [Route("ForgotPassword")]
        [HttpPost]
        public async Task<IActionResult> ForgotPassword(ForgotPasswordVm fpVm)
        {
            menu_submenu_menuactionEntity result = new menu_submenu_menuactionEntity();
            try
            {
                var chkData = _sec_userinfos.CheckUserBeforeChangePassword(fpVm.OldPassword, fpVm.UserName).FirstOrDefault();
                MenuJson menuId = new MenuJson();

                result = new menu_submenu_menuactionEntity() { status = "500", message = "Unkhnown Error!" };

                if (chkData != null)
                {
                    menuId = JsonConvert.DeserializeObject<List<MenuJson>>(chkData.menujson).ToList()[0];
                }

                if (menuId.Id == 0)
                {
                    result.status = "500";
                    result.message = "Old Password does not match.";
                }

                if (menuId.Id == 1)
                {
                    result = _sec_userinfos.ForgotPassword(fpVm.NewPassword, fpVm.UserName).FirstOrDefault();
                    if (result != null)
                    {
                        List<MenuJson> myArray = JsonConvert.DeserializeObject<List<MenuJson>>(result.menujson).ToList();
                        if (myArray.Count > 0)
                        {
                            result.status = myArray[0].Id > 0 ? "200" : "500";
                            result.message = myArray[0].Id > 0 ? "Password has been changed successfully."
                                                               : "Please check your username and new password.";
                        }
                    }
                    else
                    {
                        result.status = "500";
                    }
                }
            }
            catch (Exception ex)
            {
                result.status = "500";
                result.message = ex.Message;
            }

            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion


        #region ChangeEmail
        [Route("ChangeEmail/{confirmEmail}/{id}")]
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> ChangeEmail(string confirmEmail, string id)
        {
            var result = new menu_submenu_menuactionEntity(); 
              result = _sec_userinfos.ChangeEmail(confirmEmail, id).FirstOrDefault();

            if (result != null)
            {
                List<MenuJson> myArray = JsonConvert.DeserializeObject<List<MenuJson>>(result.menujson).ToList();
                if (myArray.Count > 0)
                {
                    result.status = myArray[0].Id > 0 ? "200" : "500";
                    result.message = "Password has been changed successfully.";
                }
            }
            else
            {
                result.status = "500"; 
            }
            await Task.Delay(1).ConfigureAwait(true);
            return Ok(new { res = result });
        }
        #endregion
    }
    public class MenuJson
    {
      public  int Id { get; set; }
    }
}
