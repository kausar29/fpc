using AdminPanel.Hubs;
using BusinessDataModel.Entities;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Hosting;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;


using RepositoryLayer.Repository.SEC_Employee;

namespace AdminPanel
{
    public class Startup
    {
        public Startup(IConfiguration configuration)
        {
            Configuration = configuration;
        }

        public IConfiguration Configuration { get; }

        // This method gets called by the runtime. Use this method to add services to the container.
        public void ConfigureServices(IServiceCollection services)
        {
            //Getting Connection String from Database
            Connection.master_con = Configuration.GetConnectionString("master_con");
            Connection.con = Configuration.GetConnectionString("databaseconnection");
            Connection.fair_con = Configuration.GetConnectionString("fair_shop_con");
            services.AddHttpContextAccessor();
            services.AddDetection();
            services.AddSession(options =>
            {
                options.IdleTimeout = TimeSpan.FromMinutes(900);
                options.Cookie.HttpOnly = true;
                options.Cookie.IsEssential = true;
            });
            // registering Service in IOC container

            services.AddServiceRepository();
            // Add Cors
            services.AddCors(Option =>
            {
                Option.AddPolicy("AllowSpecificOrigin", builder =>
                {
                    builder.WithOrigins("http://localhost:3000")
                    //builder.WithOrigins("http://192.168.15.17:100") //apps 
                    //builder.WithOrigins("http://192.168.15.3:100")
                   // builder.WithOrigins("http://192.168.15.5:100")
                   .AllowAnyHeader()
                   .AllowAnyMethod()
                   .AllowCredentials(); // Allow credentials;
                });
            });
            //var jwtSettings = Configuration.GetSection("Jwt");
            //var issuers = jwtSettings.GetSection("Issuers").Get<List<string>>();
            //var audiences = jwtSettings.GetSection("Audiences").Get<List<string>>();
            services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
                   .AddJwtBearer(options =>
                   {
                       options.TokenValidationParameters = new TokenValidationParameters
                       {
                           ValidateIssuer = true,
                           ValidateAudience = true,
                           ValidIssuer = Configuration["Jwt:Issuer"],
                           ValidAudience = Configuration["Jwt:Audience"],
                           IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(Configuration["Jwt:Key"]))
                       };
                   });

            //services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            //     .AddJwtBearer(options =>
            //     {
            //         options.TokenValidationParameters = new TokenValidationParameters
            //         {
            //             ValidateIssuer = false,
            //             ValidIssuers = issuers,
            //             ValidateAudience = false,
            //             ValidAudiences = audiences,
            //             //ValidateLifetime = true,
            //             IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings.Key)),
            //         };
            //     });



            services.AddHttpClient();
            services.AddControllers();

            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "AdminPanel", Version = "v1" });
                c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
                {
                    Name = "Authorization",
                    Type = SecuritySchemeType.Http,
                    Scheme = "Bearer",
                    In = ParameterLocation.Header,
                    Description = "Basic Authorization header using the Bearer scheme.",
                    BearerFormat = "JWT"
                });

                c.AddSecurityRequirement(new OpenApiSecurityRequirement
                {
                    {
                          new OpenApiSecurityScheme
                            {
                                Reference = new OpenApiReference
                                {
                                    Type = ReferenceType.SecurityScheme,
                                    Id = "Bearer"
                                }
                            },
                            new string[] {}
                    }
                });

            });
            services.AddScoped<ConnectionManager>();
            services.AddSignalR();

            var dataFolder = Path.Combine(Directory.GetCurrentDirectory(), "Data");
            if (!Directory.Exists(dataFolder))
            {
                Directory.CreateDirectory(dataFolder); // ✅ Auto-create if missing
            }

            //// 2. Build full path to hangfire.db
            //var dbPath = Path.Combine(dataFolder, "hangfire.db");

            //// 3. Configure Hangfire to use SQLite with that path
            //services.AddHangfire(config =>
            //    config.UseSQLiteStorage($"Data Source={dbPath};")); // ✅ connection string 

            //services.AddHangfireServer();

        }

        // This method gets called by the runtime. Use this method to configure the HTTP request pipeline.
        public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
            if (env.IsDevelopment())
            {
                app.UseDeveloperExceptionPage();
                app.UseSwagger();
                app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "AdminPanel v1"));
            }
            app.UseSession();
            app.Use(async (context, next) =>
            {
                var JWToken = context.Session.GetString("JWToken");
                if (!string.IsNullOrEmpty(JWToken))
                {
                    context.Request.Headers.Add("Authorization", "Bearer " + JWToken);
                    context.Request.Headers.Add("Content-Type", "application/json");
                }
                await next();
            });
            app.UseStaticFiles(new StaticFileOptions
            {
                FileProvider = new PhysicalFileProvider(Path.Combine(env.ContentRootPath, "StyleImages")),
                RequestPath = "/StyleImages"
            });
            app.UseStaticFiles(new StaticFileOptions
            {
                FileProvider = new PhysicalFileProvider(Path.Combine(env.ContentRootPath, "StyleProcessVideo")),
                RequestPath = "/StyleProcessVideo"
            });
            //Allow All Foder Directory
            app.UseStaticFiles(new StaticFileOptions
            {
                FileProvider = new PhysicalFileProvider(Path.Combine(Directory.GetCurrentDirectory()))
            });
        

            app.UseHttpsRedirection();
            app.UseDetection();
            app.UseRouting();
            //app.UseHangfireDashboard("/hangfire"); 
            app.UseCors("AllowSpecificOrigin");
            app.UseAuthentication();
            app.UseAuthorization();

            app.UseEndpoints(endpoints =>
            {
                endpoints.MapControllers();
                endpoints.MapHub<NotificationHubs>("/notification");
            });

            //RecurringJob.AddOrUpdate<Isec_sa_employeeRepository>(
            //"reset-salary-deduction",
            //repo => repo.ResetSalaryDeduction( 0,  1,  29266),
            //Cron.HourInterval(6)
            //); 

        }
    }
}
